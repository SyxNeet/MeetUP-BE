"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const auth_service_1 = require("./auth.service");
const local_guard_1 = require("./guards/local.guard");
const jwt_refresh_token_guard_1 = require("./guards/jwt-refresh-token.guard");
const sign_up_dto_1 = require("./dto/sign-up.dto");
const swagger_1 = require("@nestjs/swagger");
const sign_in_dto_1 = require("./dto/sign-in.dto");
const jwt_access_token_guard_1 = require("./guards/jwt-access-token.guard");
const font_end_sign_up_dto_1 = require("./dto/font-end-sign-up.dto");
const update_info_dto_1 = require("./dto/update-info.dto");
let AuthController = class AuthController {
    constructor(auth_service) {
        this.auth_service = auth_service;
    }
    async signUp(sign_up_dto) {
        return await this.auth_service.signUp(sign_up_dto);
    }
    async signUpFontend(sign_up_dto) {
        return await this.auth_service.signUpFontend(sign_up_dto);
    }
    async signUpFontendSendOtp(sign_up_dto) {
        return await this.auth_service.signUpFontendSendOtp(sign_up_dto);
    }
    async logout(request) {
        const { user } = request;
        return await this.auth_service.logout(user);
    }
    async signIn(body, request) {
        const { user } = request;
        return await this.auth_service.signIn(user._id.toString(), user);
    }
    async refreshAccessToken(request) {
        const { user } = request;
        const access_token = this.auth_service.generateAccessToken({
            user_id: user._id.toString(),
        });
        return {
            access_token,
        };
    }
    async profile(request) {
        const { user } = request;
        return await this.auth_service.get_profile(user);
    }
    async updateProfile(body, request) {
        const { user } = request;
        return await this.auth_service.updateProfile(body, user);
    }
    async updateProfileSetting(body, request) {
        const { user } = request;
        return await this.auth_service.updateProfile(body, user);
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, common_1.Post)('sign-up'),
    (0, swagger_1.ApiOperation)({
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
    }),
    (0, swagger_1.ApiBody)({
        type: sign_up_dto_1.SignUpDto,
        examples: {
            user_1: {
                value: {
                    first_name: 'John',
                    last_name: 'Doe',
                    email: 'johndoe@example.com',
                    password: '1232@asdS',
                },
            },
            user_2: {
                value: {
                    first_name: 'Michael',
                    last_name: 'Smith',
                    email: 'michaelsmith@example.com',
                    password: '1232@asdS',
                },
            },
        },
    }),
    (0, swagger_1.ApiCreatedResponse)({
        description: 'User created successfully!!',
        content: {
            'application/json': {
                examples: {
                    created_user: {
                        summary: 'Response after sign up',
                        value: {
                            access_token: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNjQ0MWNkNmJlMWQ0ZTBiNDRjNzA3NDk2IiwiaWF0IjoxNjgyMDM0MDI3LCJleHAiOjE2ODIwMzc2Mjd9.AH4z7uDWuEDjOs8sesB0ItxKUJ2M3rjul1D1mmjAKieOZblej5mp0JQE5IdgB9LlAOzOtKOLL5RWhxLCZ-YskvoRA7Yqza_rOjfIHeNseC3M66kKYqORN07aZDiA2OWhT3pXBqoKRCUBQCKLgMCAPT-CHryc0wUQGaKxP8YJO8dwIhGtjADchmzNJVBs4G7qYnpZAsORayd5GNfgoLpWmVFIBHSnPLNIL4dL8dLof0GBmVhdjhnHIUXYQlqL1wiwsmxmUC9TU2uiChm-TAhuiQyVwFokSySBJzBrLmEtgy89aaR0YizFK-QMg2xW3cJiiRzEBigTdsR0kvdUlk5GOg',
                            refresh_token: 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyX2lkIjoiNjQ0MWNkNmJlMWQ0ZTBiNDRjNzA3NDk2IiwiaWF0IjoxNjgyMDM0MDI3LCJleHAiOjE2ODIwNTkyMjd9.aKNZymKdf3VEbPkda2cYYTS7KlpCbTqdXP30LREQ2b_fJ8q8cA0OyNEARK3Jm5yGsKoNd3txi54XmEbf19LC9CuDf9kwgLasPizEeMZsAJqSbSguzE4-9b4sSdf22GyipCcZJpkXkp01Bew04J8Y4FqhNARONsWzySXg8_VVWOGkfHGJVHFs7xYyVvmt3RErJwRM5s1Ou1ok7VW62FSTSAvXw6-qsHp5T7kXo73jECBqSuNEs5JcdluoBjdaAxggHYaDgTXoRh7y4Mn_fVKCQarAsUAxg6w0fxc8Gj0nP1ct3-GjG-Of-0O-iF7uynI2Lnq_On7WUsH7rFSysNyHUg',
                        },
                    },
                },
            },
        },
    }),
    (0, swagger_1.ApiBadRequestResponse)({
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
    }),
    (0, swagger_1.ApiConflictResponse)({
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
    }),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sign_up_dto_1.SignUpDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signUp", null);
__decorate([
    (0, common_1.Post)('font-end-sign-up'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [font_end_sign_up_dto_1.FontEndSignUpDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signUpFontend", null);
__decorate([
    (0, common_1.Post)('font-end-sendOtp'),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [font_end_sign_up_dto_1.FontEndSendOtpDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signUpFontendSendOtp", null);
__decorate([
    (0, common_1.Post)('logout'),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 201, type: Boolean }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "logout", null);
__decorate([
    (0, common_1.Post)('sign-in'),
    (0, swagger_1.ApiBody)({
        type: sign_in_dto_1.SignInDto,
        examples: {
            user_1: {
                value: {
                    email: 'johndoe@example.com',
                    password: '1232@asdS',
                },
            },
            user_2: {
                value: {
                    email: 'michaelsmith@example.com',
                    password: '1232@asdS',
                },
            },
        },
    }),
    (0, swagger_1.ApiResponse)({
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
    }),
    (0, common_1.UseGuards)(local_guard_1.LocalAuthGuard),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sign_in_dto_1.SignInDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "signIn", null);
__decorate([
    (0, common_1.Post)('refresh'),
    (0, common_1.UseGuards)(jwt_refresh_token_guard_1.JwtRefreshTokenGuard),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refreshAccessToken", null);
__decorate([
    (0, common_1.Get)('profile'),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: require("./dto/user-info.dto").UserInfoDto }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "profile", null);
__decorate([
    (0, common_1.Put)('profile'),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: require("./dto/user-info.dto").UserInfoDto }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_info_dto_1.UpdateInfoSettingDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "updateProfile", null);
__decorate([
    (0, common_1.Put)('profile-setting'),
    (0, common_1.UseGuards)(jwt_access_token_guard_1.JwtAccessTokenGuard),
    openapi.ApiResponse({ status: 200, type: require("./dto/user-info.dto").UserInfoDto }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [update_info_dto_1.UpdateInfoSettingDto, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "updateProfileSetting", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('auth'),
    (0, common_1.Controller)('auth'),
    __metadata("design:paramtypes", [auth_service_1.AuthService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map