import { UsersService } from '@modules/users/users.service';
import { HttpService } from '@nestjs/axios';
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { AxiosError } from 'axios';
import * as bcrypt from 'bcryptjs';
import { catchError, firstValueFrom } from 'rxjs';
import {
  access_token_private_key,
  refresh_token_private_key,
} from 'src/constraints/jwt.constraint';
import { FontEndSendOtpDto, FontEndSignUpDto, TYPEFONTENDLOGIN } from './dto/font-end-sign-up.dto';
import { SignUpDto } from './dto/sign-up.dto';
import { TokenPayload } from './interfaces/token.interface';

import { EStatus } from '@modules/shared/enums/status.enum';
import { VendorRepositoryInterface } from '@modules/vendor/interfaces/vendor.interface';
import * as dayjs from 'dayjs';
import { getAuth } from "firebase-admin/auth";
import { uid } from 'uid';
import { UserInfoDto } from './dto/user-info.dto';
import { OtpRepositoryInterface } from './interfaces/otp.interface';
import { User } from '@modules/shared/entities/user.entity';
import { AppOrderService } from '@modules/app/modules/orders/order.service';
import { Request } from 'express';

@Injectable()
export class AuthService {
  private SALT_ROUND = 11;
  constructor(
    private config_service: ConfigService,
    private readonly users_service: UsersService,
    private readonly jwt_service: JwtService,
    private readonly httpService: HttpService,
    private readonly order_Service: AppOrderService,
    @Inject('OtpRepositoryInterface')
    private readonly otp_repository: OtpRepositoryInterface,
    @Inject('VendorRepositoryInterface')
    private readonly vendor_repository: VendorRepositoryInterface,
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
      let first_login = false;
      console.log('sign_up_dto', sign_up_dto);
      if (sign_up_dto?.type === TYPEFONTENDLOGIN.FireBase_Google) {
        const info: any = await getAuth()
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
        console.log('info', info);
        console.log('typeof', typeof info);
        if (typeof info == "object") {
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
                  token: sign_up_dto.token
                }
              });
            }
            user_info = existed_user;
          } else {
            const hashed_password = await bcrypt.hash(
              (Math.floor(Math.random() * 1000000)).toString(),
              this.SALT_ROUND,
            );
            const user = await this.users_service.create({
              name: info?.name ? info?.name : info?.email,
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
            first_login = true;
          }
        } else {
          throw new BadRequestException('Tài khoản google đăng nhập không hợp lệ!');
        }
      } else if (sign_up_dto?.type === TYPEFONTENDLOGIN.Client_Google) {
        return this.httpService.get('https://www.googleapis.com/oauth2/v3/userinfo?access_token=' + sign_up_dto.token).pipe(
          catchError((error: AxiosError) => {
            throw 'An error happened!';
          }));
        // console.log('req_google_verify_token', req_google_verify_token);
      } else if (sign_up_dto?.type === TYPEFONTENDLOGIN.FireBase_Apple) {
        const info: any = await getAuth()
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
          const { exp, email, user_id, uid } = info;
          const existed_user = await this.users_service.findOneByCondition({
            email: email,
          });
          if (existed_user) {
            // throw new ConflictException('Email already existed!!');
            if (!existed_user?.google?.uid) {
              this.users_service.update(existed_user?.id, {
                apple: {
                  uid: uid,
                  user_id: user_id,
                  email: email,
                  token: sign_up_dto.token
                }
              });
            }
            user_info = existed_user;
          } else {
            const hashed_password = await bcrypt.hash(
              (Math.floor(Math.random() * 1000000)).toString(),
              this.SALT_ROUND,
            );
            const user = await this.users_service.create({
              name: "",
              email: email,
              apple: {
                uid: uid,
                user_id: user_id,
                email: email,
              },
              username: `${email.split('@')[0]}${Math.floor(
                10 + Math.random() * (999 - 10),
              )}`, // Random username
              password: hashed_password,
            } as any);
            user_info = user;
            first_login = true;
          }
        } else {
          throw new BadRequestException('Wrong credentials!!');
        }
      } else if (sign_up_dto?.type === TYPEFONTENDLOGIN.FireBase_Whatapp) {
        if (sign_up_dto?.phone) {
          const checkOtp = await this.otp_repository.findOneByCondition({
            phone: sign_up_dto?.phone,
            day: dayjs().format("DD/MM/YYYY"),
            otp: sign_up_dto?.token,
            status: true
          });
          if (checkOtp) {
            // cho phep login
            const existed_user = await this.users_service.findOneByCondition({
              whatsapp_contact: sign_up_dto?.phone,
              is_active: EStatus.approved
            });
            if (existed_user) {
              user_info = existed_user;
            } else {
              const hashed_password = await bcrypt.hash(
                (Math.floor(Math.random() * 1000000)).toString(),
                this.SALT_ROUND,
              );
              const user = await this.users_service.create({
                name: sign_up_dto?.phone,
                username: sign_up_dto?.phone, // Random username
                password: hashed_password,
                whatsapp_contact: sign_up_dto?.phone
              } as any);
              user_info = user;
              first_login = true;
            }
            this.otp_repository.update(checkOtp._id, {
              status: false
            })
          } else {
            throw new BadRequestException({
              message: 'Otp is not valid!'
            });
          }
        } else {
          throw new BadRequestException({
            message: 'Phone is require!'
          });
        }
      }
      if (user_info && user_info?.is_active == EStatus.approved) {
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
          first_login
        };
      } else {
        throw new ForbiddenException();
        // throw new BadRequestException('Wrong credentials!!');
      }
    } catch (error) {
      console.log('error', error);
      throw new BadRequestException('Wrong credentials!!');
      // throw error;
    }
  }

  async signUpFontendSendOtp(sign_up_dto: FontEndSendOtpDto) {
    try {
      if (sign_up_dto?.type === TYPEFONTENDLOGIN.FireBase_Whatapp) {
        // Check xem hôm nnay đã gửi bao nhiêu code
        const checkCountOtp = await this.otp_repository.findAll({
          phone: sign_up_dto.phone,
          day: dayjs().format("DD/MM/YYYY")
        })
        console.log("phone", sign_up_dto.phone.slice(1));
        if (checkCountOtp && checkCountOtp.count >= 5) {
          throw new BadRequestException('Limit request one day!');
        } else {
          const code = uid(6);
          const { data } = await firstValueFrom(this.httpService.post(`https://graph.facebook.com/v20.0/${this.config_service.get("WHATSAPP_PHONE_ID")}/messages`, {
            "messaging_product": "whatsapp",
            "to": sign_up_dto.phone.slice(1),
            "type": "template",
            "template": {
              "name": "send_code_login",
              "language": {
                "code": "en"
              },
              "components": [
                {
                  "type": "body",
                  "parameters": [
                    {
                      "type": "text",
                      "text": code
                    }
                  ]
                },
                {
                  "type": "button",
                  "sub_type": "url",
                  "index": 0,
                  "parameters": [
                    {
                      "type": "text",
                      "text": code
                    }
                  ]
                }
              ]
            }
          }, {
            headers: {
              Authorization: "Bearer " + this.config_service.get("WHATSAPP_TOKEN")
            }
          }).pipe(
            catchError((error: AxiosError) => {
              const data: any = error?.response?.data;
              console.log('error', error);
              if (data?.error) {
                throw new BadRequestException(data?.error, "OAuthException");
              }
              throw new BadRequestException({
                message: 'An error happened!'
              });
            }),
          ));
          console.log('data', data);
          this.otp_repository.create({
            phone: sign_up_dto.phone,
            otp: code,
            day: dayjs().format("DD/MM/YYYY"),
            status: true
          })
          return {
            message: 'Send Otp success!'
          }
        }
      } else {
        throw new BadRequestException({
          message: 'Not support!'
        });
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
      const isFirstDeal = await this.order_Service.getIsFirstDeal(user?._id)
      if (usera?.isFirstOrder == true && isFirstDeal == false) {
        await this.users_service.update(user?._id, {
          isFirstOrder: false,
        });
      }
      return new UserInfoDto(usera, {
        isFirstDeal
      });
    } catch (error) {
      throw error;
    }
  }

  async updateProfile(body, user: User) {
    try {
      const { provider_code, ...bodyUpdate } = body;
      const constInfo = await this.users_service.getUserWithRole(user?._id as string);
      const dataUpdate: any = { ...bodyUpdate }
      if (body?.whatsapp_contact) {
        const checkUser = await this.users_service.findOneByCondition({
          whatsapp_contact: body?.whatsapp_contact
        });
        if (checkUser && checkUser?._id != user?._id) {
          throw new BadRequestException({
            message: 'Whatsapp is exist!'
          });
        }
      }

      if (body?.provider_code) {
        if (constInfo?.provider_code) {
          throw new BadRequestException({
            message: 'provider code is exist!'
          });
        } else {
          const provider_info = await this.vendor_repository.findOneByCondition({
            code: body?.provider_code ? body?.provider_code.toUpperCase() : ""
          })
          if (provider_info) {
            dataUpdate.provider_code = provider_info._id;
          } else {
            throw new BadRequestException({
              message: 'provider code is valid!'
            });
          }
        }
      }

      await this.users_service.update(user?._id, {
        ...dataUpdate, ...{
          first_login: false,
        }
      });
      const usera = await this.users_service.getUserWithRole(user?._id as string);
      const isFirstDeal = await this.order_Service.getIsFirstDeal(user?._id)
      if (usera?.isFirstOrder == true && isFirstDeal == false) {
        await this.users_service.update(user?._id, {
          isFirstOrder: false,
        });
      }
      return new UserInfoDto(usera, {
        isFirstDeal
      });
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

  async getJWTIsPublic(request: Request) {
    const token = this.extractTokenFromHeader(request);
    if (token) {
      // const payload = await this.jwt_service.verifyAsync(
      //   token,
      //   {
      //     secret: access_token_private_key
      //   }
      // );
      const payload = this.parseJwt(token);
      const userInfo = await this.users_service.getUserWithRole(payload?.user_id);
      if (userInfo && userInfo?.is_active == EStatus.approved) {
        return userInfo;
      } else {
        return null
      }
    } else {
      return null
    }
  }
  parseJwt(token) {
    return JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
  }
  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
