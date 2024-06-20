import { Body, Controller, Get, Post, Put, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LocalAuthGuard } from './guards/local.guard';
import { RequestWithUser } from '@modules/shared/types/requests.type';
import { JwtRefreshTokenGuard } from './guards/jwt-refresh-token.guard';
import { SignUpDto } from './dto/sign-up.dto';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { SignInDto } from './dto/sign-in.dto';
import { JwtAccessTokenGuard } from './guards/jwt-access-token.guard';
import { FontEndSendOtpDto, FontEndSignUpDto } from './dto/font-end-sign-up.dto';
import { UpdateInfoDto, UpdateInfoSettingDto } from './dto/update-info.dto';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth_service: AuthService) { }

  @Post('sign-up')
  @ApiOperation({
    summary: 'User sign up to platform',
    description: '## User sign up',
    servers: [
      {
        url: 'http://localhost:3333',
        description: 'Current server',
      },
      {
        url: 'http://localhost:9000',
        description: 'Authentication service if exist',
      },
    ],
  })
  @ApiBody({
    type: SignUpDto,
    examples: {
      user_1: {
        value: {
          first_name: 'John',
          last_name: 'Doe',
          email: 'johndoe@example.com',
          password: '1232@asdS',
        } as SignUpDto,
      },
      user_2: {
        value: {
          first_name: 'Michael',
          last_name: 'Smith',
          email: 'michaelsmith@example.com',
          password: '1232@asdS',
        } as SignUpDto,
      },
    },
  })
  @ApiCreatedResponse({
    description: 'User created successfully!!',
    content: {
      'application/json': {
        examples: {
          created_user: {
            summary: 'Response after sign up',
            value: {
              access_token:
                'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNjQ0MWNkNmJlMWQ0ZTBiNDRjNzA3NDk2IiwiaWF0IjoxNjgyMDM0MDI3LCJleHAiOjE2ODIwMzc2Mjd9.AH4z7uDWuEDjOs8sesB0ItxKUJ2M3rjul1D1mmjAKieOZblej5mp0JQE5IdgB9LlAOzOtKOLL5RWhxLCZ-YskvoRA7Yqza_rOjfIHeNseC3M66kKYqORN07aZDiA2OWhT3pXBqoKRCUBQCKLgMCAPT-CHryc0wUQGaKxP8YJO8dwIhGtjADchmzNJVBs4G7qYnpZAsORayd5GNfgoLpWmVFIBHSnPLNIL4dL8dLof0GBmVhdjhnHIUXYQlqL1wiwsmxmUC9TU2uiChm-TAhuiQyVwFokSySBJzBrLmEtgy89aaR0YizFK-QMg2xW3cJiiRzEBigTdsR0kvdUlk5GOg',
              refresh_token:
                'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNjQ0MWNkNmJlMWQ0ZTBiNDRjNzA3NDk2IiwiaWF0IjoxNjgyMDM0MDI3LCJleHAiOjE2ODIwNTkyMjd9.aKNZymKdf3VEbPkda2cYYTS7KlpCbTqdXP30LREQ2b_fJ8q8cA0OyNEARK3Jm5yGsKoNd3txi54XmEbf19LC9CuDf9kwgLasPizEeMZsAJqSbSguzE4-9b4sSdf22GyipCcZJpkXkp01Bew04J8Y4FqhNARONsWzySXg8_VVWOGkfHGJVHFs7xYyVvmt3RErJwRM5s1Ou1ok7VW62FSTSAvXw6-qsHp5T7kXo73jECBqSuNEs5JcdluoBjdaAxggHYaDgTXoRh7y4Mn_fVKCQarAsUAxg6w0fxc8Gj0nP1ct3-GjG-Of-0O-iF7uynI2Lnq_On7WUsH7rFSysNyHUg',
            },
          },
        },
      },
    },
  })
  @ApiBadRequestResponse({
    description: 'Validation failed',
    content: {
      'application/json': {
        examples: {
          invalid_email_password: {
            value: {
              statusCode: 400,
              message: [
                'email must be an email',
                'password is not strong enough',
              ],
              error: 'Bad Request',
            },
          },
          some_fields_missing: {
            value: {
              statusCode: 400,
              message: [
                'last_name must be shorter than or equal to 50 characters',
                'last_name should not be empty',
              ],
              error: 'Bad Request',
            },
          },
        },
      },
    },
  })
  @ApiConflictResponse({
    description: 'Conflict user info',
    content: {
      'application/json': {
        examples: {
          email_duplication: {
            value: {
              statusCode: 409,
              message: 'Email already existed!!',
              error: 'Conflict',
            },
          },
          username_duplication: {
            value: {
              statusCode: 409,
              message: 'Username already existed!!',
              error: 'Conflict',
            },
          },
        },
      },
    },
  })
  async signUp(@Body() sign_up_dto: SignUpDto) {
    return await this.auth_service.signUp(sign_up_dto);
  }

  @Post('font-end-sign-up')
  async signUpFontend(@Body() sign_up_dto: FontEndSignUpDto) {
    return await this.auth_service.signUpFontend(sign_up_dto);
  }

  @Post('font-end-sendOtp')
  async signUpFontendSendOtp(@Body() sign_up_dto: FontEndSendOtpDto) {
    return await this.auth_service.signUpFontendSendOtp(sign_up_dto);
  }

  @Post('logout')
  @UseGuards(JwtAccessTokenGuard)
  async logout(@Req() request: RequestWithUser) {
    const { user } = request;
    return await this.auth_service.logout(user);
  }

  @Post('sign-in')
  @ApiBody({
    type: SignInDto,
    examples: {
      user_1: {
        value: {
          email: 'johndoe@example.com',
          password: '1232@asdS',
        } as SignInDto,
      },
      user_2: {
        value: {
          email: 'michaelsmith@example.com',
          password: '1232@asdS',
        } as SignInDto,
      },
    },
  })
  @ApiResponse({
    status: 401,
    description: 'Unauthorized',
    content: {
      'application/json': {
        example: {
          statusCode: 400,
          message: 'Wrong credentials!!',
          error: 'Bad Request',
        },
      },
    },
  })
  @UseGuards(LocalAuthGuard)
  async signIn(@Body() body: SignInDto, @Req() request: RequestWithUser) {
    const { user } = request;
    return await this.auth_service.signIn(user._id.toString(), user);
  }

  @Post('refresh')
  @UseGuards(JwtRefreshTokenGuard)
  async refreshAccessToken(@Req() request: RequestWithUser) {
    const { user } = request;
    const access_token = this.auth_service.generateAccessToken({
      user_id: user._id.toString(),
    });
    return {
      access_token,
    };
  }

  @Get('profile')
  @UseGuards(JwtAccessTokenGuard)
  async profile(@Req() request: RequestWithUser) {
    const { user } = request;
    return await this.auth_service.get_profile(user);
  }

  @Put('profile')
  @UseGuards(JwtAccessTokenGuard)
  async updateProfile(@Body() body: UpdateInfoDto, @Req() request: RequestWithUser) {
    const { user } = request;
    return await this.auth_service.updateProfile(body, user);
  }

  @Put('profile-setting')
  @UseGuards(JwtAccessTokenGuard)
  async updateProfileSetting(@Body() body: UpdateInfoSettingDto, @Req() request: RequestWithUser) {
    const { user } = request;
    return await this.auth_service.updateProfile(body, user);
  }
}
