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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const users_service_1 = require("../users/users.service");
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const config_1 = require("@nestjs/config");
const bcrypt = require("bcryptjs");
const jwt_constraint_1 = require("../../constraints/jwt.constraint");
const rxjs_1 = require("rxjs");
const font_end_sign_up_dto_1 = require("./dto/font-end-sign-up.dto");
const axios_1 = require("@nestjs/axios");
const auth_1 = require("firebase-admin/auth");
const user_info_dto_1 = require("./dto/user-info.dto");
let AuthService = class AuthService {
    constructor(config_service, users_service, jwt_service, httpService) {
        this.config_service = config_service;
        this.users_service = users_service;
        this.jwt_service = jwt_service;
        this.httpService = httpService;
        this.SALT_ROUND = 11;
    }
    async signUp(sign_up_dto) {
        try {
            const existed_user = await this.users_service.findOneByCondition({
                email: sign_up_dto.email,
            });
            if (existed_user) {
                throw new common_1.ConflictException('Email already existed!!');
            }
            const hashed_password = await bcrypt.hash(sign_up_dto.password, this.SALT_ROUND);
            const user = await this.users_service.create({
                ...sign_up_dto,
                username: `${sign_up_dto.email.split('@')[0]}${Math.floor(10 + Math.random() * (999 - 10))}`,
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
        }
        catch (error) {
            throw error;
        }
    }
    async signUpFontend(sign_up_dto) {
        try {
            let user_info = {};
            if (sign_up_dto?.type === font_end_sign_up_dto_1.TYPEFONTENDLOGIN.FireBase_Google) {
                const info = await (0, auth_1.getAuth)()
                    .verifyIdToken(sign_up_dto.token)
                    .then((decodedToken) => {
                    return decodedToken;
                })
                    .catch((error) => {
                    return false;
                });
                if (typeof info === 'object') {
                    const { exp, email, name, picture, user_id, uid } = info;
                    const existed_user = await this.users_service.findOneByCondition({
                        email: email,
                    });
                    if (existed_user) {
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
                    }
                    else {
                        const hashed_password = await bcrypt.hash((Math.floor(Math.random() * 1000000)).toString(), this.SALT_ROUND);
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
                            username: `${email.split('@')[0]}${Math.floor(10 + Math.random() * (999 - 10))}`,
                            password: hashed_password,
                        });
                        user_info = user;
                    }
                }
                else {
                    throw new common_1.BadRequestException('Wrong credentials!!');
                }
            }
            else if (sign_up_dto?.type === font_end_sign_up_dto_1.TYPEFONTENDLOGIN.Client_Google) {
                return this.httpService.get('https://www.googleapis.com/oauth2/v3/userinfo?access_token=' + sign_up_dto.token).pipe((0, rxjs_1.catchError)((error) => {
                    throw 'An error happened!';
                }));
            }
            if (user_info) {
                const refresh_token = this.generateRefreshToken({
                    user_id: user_info._id.toString(),
                });
                await this.storeRefreshToken(user_info._id.toString(), refresh_token);
                const userInfo = new user_info_dto_1.UserInfoDto(user_info);
                return {
                    userInfo,
                    access_token: this.generateAccessToken({
                        user_id: user_info._id.toString(),
                    }),
                    refresh_token,
                };
            }
            else {
                throw new common_1.BadRequestException('Wrong credentials!!');
            }
        }
        catch (error) {
            throw error;
        }
    }
    async signIn(user_id, user) {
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
        }
        catch (error) {
            throw error;
        }
    }
    async logout(user) {
        try {
            await this.users_service.update(user.id, {
                last_logout: new Date()
            });
            return true;
        }
        catch (error) {
            throw error;
        }
    }
    async get_profile(user) {
        try {
            const usera = await this.users_service.getUserWithRole(user?._id);
            return new user_info_dto_1.UserInfoDto(usera);
        }
        catch (error) {
            throw error;
        }
    }
    async updateProfile(body, user) {
        try {
            await this.users_service.update(user?._id, {
                ...body, ...{
                    first_login: false,
                }
            });
            const usera = await this.users_service.getUserWithRole(user?._id);
            return new user_info_dto_1.UserInfoDto(usera);
        }
        catch (error) {
            throw error;
        }
    }
    async getAuthenticatedUser(email, password) {
        try {
            const user = await this.users_service.getUserByEmail(email);
            await this.verifyPlainContentWithHashedContent(password, user.password);
            return user;
        }
        catch (error) {
            throw new common_1.BadRequestException('Wrong credentials!!');
        }
    }
    async verifyPlainContentWithHashedContent(plain_text, hashed_text) {
        console.log('plain_text', plain_text);
        console.log('hashed_text', hashed_text);
        const is_matching = await bcrypt.compare(plain_text, hashed_text);
        if (!is_matching) {
            throw new common_1.BadRequestException();
        }
    }
    async getUserIfRefreshTokenMatched(user_id, refresh_token) {
        try {
            const user = await this.users_service.findOneByCondition({
                _id: user_id,
            });
            if (!user) {
                throw new common_1.UnauthorizedException();
            }
            await this.verifyPlainContentWithHashedContent(refresh_token, user.current_refresh_token);
            return user;
        }
        catch (error) {
            throw error;
        }
    }
    generateAccessToken(payload) {
        return this.jwt_service.sign(payload, {
            algorithm: 'RS256',
            privateKey: jwt_constraint_1.access_token_private_key,
            expiresIn: `${this.config_service.get('JWT_ACCESS_TOKEN_EXPIRATION_TIME')}s`,
        });
    }
    generateRefreshToken(payload) {
        return this.jwt_service.sign(payload, {
            algorithm: 'RS256',
            privateKey: jwt_constraint_1.refresh_token_private_key,
            expiresIn: `${this.config_service.get('JWT_REFRESH_TOKEN_EXPIRATION_TIME')}s`,
        });
    }
    async storeRefreshToken(user_id, token) {
        try {
            const hashed_token = await bcrypt.hash(token, this.SALT_ROUND);
            await this.users_service.setCurrentRefreshToken(user_id, hashed_token);
        }
        catch (error) {
            throw error;
        }
    }
    parseName(input) {
        var fullName = input || "";
        var result = {};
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
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        users_service_1.UsersService,
        jwt_1.JwtService,
        axios_1.HttpService])
], AuthService);
//# sourceMappingURL=auth.service.js.map