import { User } from '@modules/users/entities/user.entity';
import { UsersService } from '@modules/users/users.service';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TokenPayload } from './interfaces/token.interface';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import {
  access_token_private_key,
  refresh_token_private_key,
} from 'src/constraints/jwt.constraint';
import { SignUpDto } from './dto/sign-up.dto';
import { catchError, first } from 'rxjs';
import { FontEndSignUpDto, TYPEFONTENDLOGIN } from './dto/font-end-sign-up.dto';
import axios, { AxiosError } from 'axios';
import { HttpService } from '@nestjs/axios';

import * as admin from 'firebase-admin';
import { getAppCheck } from "firebase-admin/app-check";
import { DecodedIdToken, getAuth } from "firebase-admin/auth";
import { UserInfoDto } from './dto/user-info.dto';

@Injectable()
export class AuthService {
  private SALT_ROUND = 11;
  constructor(
    private config_service: ConfigService,
    private readonly users_service: UsersService,
    private readonly jwt_service: JwtService,
    private readonly httpService: HttpService
  ) { }

  async signUp(sign_up_dto: SignUpDto) {
    try {
      const existed_user = await this.users_service.findOneByCondition({
        email: sign_up_dto.email,
      });
      if (existed_user) {
        throw new ConflictException('Email already existed!!');
      }
      const hashed_password = await bcrypt.hash(
        sign_up_dto.password,
        this.SALT_ROUND,
      );
      const user = await this.users_service.create({
        ...sign_up_dto,
        username: `${sign_up_dto.email.split('@')[0]}${Math.floor(
          10 + Math.random() * (999 - 10),
        )}`, // Random username
        password: hashed_password,
      });
      const refresh_token = this.generateRefreshToken({
        user_id: user._id.toString(),
      });
      await this.storeRefreshToken(user._id.toString(), refresh_token);
      return {
        access_token: this.generateAccessToken({
          user_id: user._id.toString(),
        }),
        refresh_token,
      };
    } catch (error) {
      throw error;
    }
  }

  async signUpFontend(sign_up_dto: FontEndSignUpDto) {
    try {
      let user_info: any = {};
      if (sign_up_dto?.type === TYPEFONTENDLOGIN.FireBase_Google) {
        const info = await getAuth()
          .verifyIdToken(sign_up_dto.token)
          .then((decodedToken) => {
            return decodedToken;
            // ...
          })
          .catch((error) => {
            // Handle error
            // throw error;
            return false
          });
        if (typeof info === 'object') {
          const { exp, email, name, picture, user_id, uid } = info;
          const existed_user = await this.users_service.findOneByCondition({
            email: email,
          });
          if (existed_user) {
            // throw new ConflictException('Email already existed!!');
            if (!existed_user?.google?.uid) {
              this.users_service.update(existed_user?.id, {
                google: {
                  uid: uid,
                  user_id: user_id,
                  email: email,
                }
              });
            }
            user_info = existed_user;
          } else {
            const hashed_password = await bcrypt.hash(
              (Math.floor(Math.random() * 1000000)).toString(),
              this.SALT_ROUND,
            );
            const namefull_info = this.parseName(name);
            const user = await this.users_service.create({
              first_name: namefull_info.name + (namefull_info?.middleName ? namefull_info?.middleName : ""),
              last_name: namefull_info?.lastName ? namefull_info?.lastName : "",
              email: email,
              google: {
                uid: uid,
                user_id: user_id,
                email: email,
              },
              avatar: picture,
              username: `${email.split('@')[0]}${Math.floor(
                10 + Math.random() * (999 - 10),
              )}`, // Random username
              password: hashed_password,
            } as any);
            user_info = user;
          }
        } else {
          throw new BadRequestException('Wrong credentials!!');
        }
      } else if (sign_up_dto?.type === TYPEFONTENDLOGIN.Client_Google) {
        return this.httpService.get('https://www.googleapis.com/oauth2/v3/userinfo?access_token=' + sign_up_dto.token).pipe(
          catchError((error: AxiosError) => {
            throw 'An error happened!';
          }));
        // console.log('req_google_verify_token', req_google_verify_token);
      }
      if (user_info) {
        const refresh_token = this.generateRefreshToken({
          user_id: user_info._id.toString(),
        });
        await this.storeRefreshToken(user_info._id.toString(), refresh_token);
        // Thong tin user
        const userInfo = new UserInfoDto(user_info);
        return {
          userInfo,
          access_token: this.generateAccessToken({
            user_id: user_info._id.toString(),
          }),
          refresh_token,
        };
      } else {
        throw new BadRequestException('Wrong credentials!!');
      }
    } catch (error) {
      throw error;
    }
  }

  async signIn(user_id: string, user: User) {
    try {
      const access_token = this.generateAccessToken({
        user_id,
      });
      const refresh_token = this.generateRefreshToken({
        user_id,
      });
      await this.storeRefreshToken(user_id, refresh_token);
      return {
        access_token,
        refresh_token,
      };
    } catch (error) {
      throw error;
    }
  }

  async logout(user: User) {
    try {
      await this.users_service.update(user.id, {
        last_logout: new Date()
      });
      return true;
    } catch (error) {
      throw error;
    }
  }

  async get_profile(user: User) {
    try {
      const usera = await this.users_service.getUserWithRole(user?._id as string);
      return new UserInfoDto(usera);
    } catch (error) {
      throw error;
    }
  }

  async updateProfile(body, user: User) {
    try {
      await this.users_service.update(user?._id, {
        ...body, ...{
          first_login: false,
        }
      });
      const usera = await this.users_service.getUserWithRole(user?._id as string);
      return new UserInfoDto(usera);
    } catch (error) {
      throw error;
    }
  }

  async getAuthenticatedUser(email: string, password: string): Promise<User> {
    try {
      const user = await this.users_service.getUserByEmail(email);
      await this.verifyPlainContentWithHashedContent(password, user.password);
      return user;
    } catch (error) {
      throw new BadRequestException('Wrong credentials!!');
    }
  }

  private async verifyPlainContentWithHashedContent(
    plain_text: string,
    hashed_text: string,
  ) {
    console.log('plain_text', plain_text);
    console.log('hashed_text', hashed_text);
    const is_matching = await bcrypt.compare(plain_text, hashed_text);
    if (!is_matching) {
      throw new BadRequestException();
    }
  }

  async getUserIfRefreshTokenMatched(
    user_id: string,
    refresh_token: string,
  ): Promise<User> {
    try {
      const user = await this.users_service.findOneByCondition({
        _id: user_id,
      });
      if (!user) {
        throw new UnauthorizedException();
      }
      await this.verifyPlainContentWithHashedContent(
        refresh_token,
        user.current_refresh_token,
      );
      return user;
    } catch (error) {
      throw error;
    }
  }

  generateAccessToken(payload: TokenPayload) {
    return this.jwt_service.sign(payload, {
      algorithm: 'RS256',
      privateKey: access_token_private_key,
      expiresIn: `${this.config_service.get<string>(
        'JWT_ACCESS_TOKEN_EXPIRATION_TIME',
      )}s`,
    });
  }

  generateRefreshToken(payload: TokenPayload) {
    return this.jwt_service.sign(payload, {
      algorithm: 'RS256',
      privateKey: refresh_token_private_key,
      expiresIn: `${this.config_service.get<string>(
        'JWT_REFRESH_TOKEN_EXPIRATION_TIME',
      )}s`,
    });
  }

  async storeRefreshToken(user_id: string, token: string): Promise<void> {
    try {
      const hashed_token = await bcrypt.hash(token, this.SALT_ROUND);
      await this.users_service.setCurrentRefreshToken(user_id, hashed_token);
    } catch (error) {
      throw error;
    }
  }

  parseName(input: string) {
    var fullName = input || "";
    var result: any = {};

    if (fullName.length > 0) {
      var nameTokens = fullName.match(/(?:(?:[A-ZÁ-ÚÑÜ][a-zá-úñü]+){1,2})|(?:(?:[aeodlsz]{1,3}[ ]){0,2}[A-ZÁ-ÚÑÜ][a-zá-úñü]+)/gms) || [];

      switch (nameTokens.length) {
        case 1:
          [result.name] = nameTokens;
          break;
        case 2:
          [result.name, result.lastName] = nameTokens;
          break;
        case 3:
          [result.name, result.lastName, result.secondLastName] = nameTokens;
          break;
        default:
          [result.name, result.middleName, result.lastName, result.secondLastName] = nameTokens;
      }
    }

    return result;
  }
}
