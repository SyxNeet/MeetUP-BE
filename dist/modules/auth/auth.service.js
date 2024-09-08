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
exports.AuthService = void 0;
const users_service_1 = require("../users/users.service");
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcryptjs");
const rxjs_1 = require("rxjs");
const jwt_constraint_1 = require("../../constraints/jwt.constraint");
const font_end_sign_up_dto_1 = require("./dto/font-end-sign-up.dto");
const status_enum_1 = require("../shared/enums/status.enum");
const dayjs = require("dayjs");
const auth_1 = require("firebase-admin/auth");
const uid_1 = require("uid");
const user_info_dto_1 = require("./dto/user-info.dto");
const order_service_1 = require("../app/modules/orders/order.service");
let AuthService = class AuthService {
    constructor(config_service, users_service, jwt_service, httpService, order_Service, otp_repository, vendor_repository) {
        this.config_service = config_service;
        this.users_service = users_service;
        this.jwt_service = jwt_service;
        this.httpService = httpService;
        this.order_Service = order_Service;
        this.otp_repository = otp_repository;
        this.vendor_repository = vendor_repository;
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
            let first_login = false;
            console.log('sign_up_dto', sign_up_dto);
            if (sign_up_dto?.type === font_end_sign_up_dto_1.TYPEFONTENDLOGIN.FireBase_Google) {
                const info = await (0, auth_1.getAuth)()
                    .verifyIdToken(sign_up_dto.token)
                    .then((decodedToken) => {
                    return decodedToken;
                })
                    .catch((error) => {
                    return false;
                });
                console.log('info', info);
                console.log('typeof', typeof info);
                if (typeof info == "object") {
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
                                    token: sign_up_dto.token
                                }
                            });
                        }
                        user_info = existed_user;
                    }
                    else {
                        const hashed_password = await bcrypt.hash((Math.floor(Math.random() * 1000000)).toString(), this.SALT_ROUND);
                        const user = await this.users_service.create({
                            name: info?.name ? info?.name : info?.email,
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
                        first_login = true;
                    }
                }
                else {
                    throw new common_1.BadRequestException('Tài khoản google đăng nhập không hợp lệ!');
                }
            }
            else if (sign_up_dto?.type === font_end_sign_up_dto_1.TYPEFONTENDLOGIN.Client_Google) {
                return this.httpService.get('https://www.googleapis.com/oauth2/v3/userinfo?access_token=' + sign_up_dto.token).pipe((0, rxjs_1.catchError)((error) => {
                    throw 'An error happened!';
                }));
            }
            else if (sign_up_dto?.type === font_end_sign_up_dto_1.TYPEFONTENDLOGIN.FireBase_Apple) {
                const info = await (0, auth_1.getAuth)()
                    .verifyIdToken(sign_up_dto.token)
                    .then((decodedToken) => {
                    return decodedToken;
                })
                    .catch((error) => {
                    return false;
                });
                if (typeof info === 'object') {
                    const { exp, email, user_id, uid } = info;
                    const existed_user = await this.users_service.findOneByCondition({
                        email: email,
                    });
                    if (existed_user) {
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
                    }
                    else {
                        const hashed_password = await bcrypt.hash((Math.floor(Math.random() * 1000000)).toString(), this.SALT_ROUND);
                        const user = await this.users_service.create({
                            name: "",
                            email: email,
                            apple: {
                                uid: uid,
                                user_id: user_id,
                                email: email,
                            },
                            username: `${email.split('@')[0]}${Math.floor(10 + Math.random() * (999 - 10))}`,
                            password: hashed_password,
                        });
                        user_info = user;
                        first_login = true;
                    }
                }
                else {
                    throw new common_1.BadRequestException('Wrong credentials!!');
                }
            }
            else if (sign_up_dto?.type === font_end_sign_up_dto_1.TYPEFONTENDLOGIN.FireBase_Whatapp) {
                if (sign_up_dto?.phone) {
                    const checkOtp = await this.otp_repository.findOneByCondition({
                        phone: sign_up_dto?.phone,
                        day: dayjs().format("DD/MM/YYYY"),
                        otp: sign_up_dto?.token,
                        status: true
                    });
                    if (checkOtp) {
                        const existed_user = await this.users_service.findOneByCondition({
                            whatsapp_contact: sign_up_dto?.phone,
                            is_active: status_enum_1.EStatus.approved
                        });
                        if (existed_user) {
                            user_info = existed_user;
                        }
                        else {
                            const hashed_password = await bcrypt.hash((Math.floor(Math.random() * 1000000)).toString(), this.SALT_ROUND);
                            const user = await this.users_service.create({
                                name: sign_up_dto?.phone,
                                username: sign_up_dto?.phone,
                                password: hashed_password,
                                whatsapp_contact: sign_up_dto?.phone
                            });
                            user_info = user;
                            first_login = true;
                        }
                        this.otp_repository.update(checkOtp._id, {
                            status: false
                        });
                    }
                    else {
                        throw new common_1.BadRequestException({
                            message: 'Otp is not valid!'
                        });
                    }
                }
                else {
                    throw new common_1.BadRequestException({
                        message: 'Phone is require!'
                    });
                }
            }
            if (user_info && user_info?.is_active == status_enum_1.EStatus.approved) {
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
                    first_login
                };
            }
            else {
                throw new common_1.ForbiddenException();
            }
        }
        catch (error) {
            console.log('error', error);
            throw new common_1.BadRequestException('Wrong credentials!!');
        }
    }
    async signUpFontendSendOtp(sign_up_dto) {
        try {
            if (sign_up_dto?.type === font_end_sign_up_dto_1.TYPEFONTENDLOGIN.FireBase_Whatapp) {
                const checkCountOtp = await this.otp_repository.findAll({
                    phone: sign_up_dto.phone,
                    day: dayjs().format("DD/MM/YYYY")
                });
                console.log("phone", sign_up_dto.phone.slice(1));
                if (checkCountOtp && checkCountOtp.count >= 5) {
                    throw new common_1.BadRequestException('Limit request one day!');
                }
                else {
                    const code = (0, uid_1.uid)(6);
                    const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`https://graph.facebook.com/v20.0/${this.config_service.get("WHATSAPP_PHONE_ID")}/messages`, {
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
                    }).pipe((0, rxjs_1.catchError)((error) => {
                        const data = error?.response?.data;
                        console.log('error', error);
                        if (data?.error) {
                            throw new common_1.BadRequestException(data?.error, "OAuthException");
                        }
                        throw new common_1.BadRequestException({
                            message: 'An error happened!'
                        });
                    })));
                    console.log('data', data);
                    this.otp_repository.create({
                        phone: sign_up_dto.phone,
                        otp: code,
                        day: dayjs().format("DD/MM/YYYY"),
                        status: true
                    });
                    return {
                        message: 'Send Otp success!'
                    };
                }
            }
            else {
                throw new common_1.BadRequestException({
                    message: 'Not support!'
                });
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
            const isFirstDeal = await this.order_Service.getIsFirstDeal(user?._id);
            if (usera?.isFirstOrder == true && isFirstDeal == false) {
                await this.users_service.update(user?._id, {
                    isFirstOrder: false,
                });
            }
            return new user_info_dto_1.UserInfoDto(usera, {
                isFirstDeal
            });
        }
        catch (error) {
            throw error;
        }
    }
    async updateProfile(body, user) {
        try {
            const { provider_code, ...bodyUpdate } = body;
            const constInfo = await this.users_service.getUserWithRole(user?._id);
            const dataUpdate = { ...bodyUpdate };
            if (body?.whatsapp_contact) {
                const checkUser = await this.users_service.findOneByCondition({
                    whatsapp_contact: body?.whatsapp_contact
                });
                if (checkUser && checkUser?._id != user?._id) {
                    throw new common_1.BadRequestException({
                        message: 'Whatsapp is exist!'
                    });
                }
            }
            if (body?.provider_code) {
                if (constInfo?.provider_code) {
                    throw new common_1.BadRequestException({
                        message: 'provider code is exist!'
                    });
                }
                else {
                    const provider_info = await this.vendor_repository.findOneByCondition({
                        code: body?.provider_code ? body?.provider_code.toUpperCase() : ""
                    });
                    if (provider_info) {
                        dataUpdate.provider_code = provider_info._id;
                    }
                    else {
                        throw new common_1.BadRequestException({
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
            const usera = await this.users_service.getUserWithRole(user?._id);
            const isFirstDeal = await this.order_Service.getIsFirstDeal(user?._id);
            if (usera?.isFirstOrder == true && isFirstDeal == false) {
                await this.users_service.update(user?._id, {
                    isFirstOrder: false,
                });
            }
            return new user_info_dto_1.UserInfoDto(usera, {
                isFirstDeal
            });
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
    async getJWTIsPublic(request) {
        const token = this.extractTokenFromHeader(request);
        if (token) {
            const payload = this.parseJwt(token);
            const userInfo = await this.users_service.getUserWithRole(payload?.user_id);
            if (userInfo && userInfo?.is_active == status_enum_1.EStatus.approved) {
                return userInfo;
            }
            else {
                return null;
            }
        }
        else {
            return null;
        }
    }
    parseJwt(token) {
        return JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
    }
    extractTokenFromHeader(request) {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(5, (0, common_1.Inject)('OtpRepositoryInterface')),
    __param(6, (0, common_1.Inject)('VendorRepositoryInterface')),
    __metadata("design:paramtypes", [config_1.ConfigService,
        users_service_1.UsersService,
        jwt_1.JwtService,
        axios_1.HttpService,
        order_service_1.AppOrderService, Object, Object])
], AuthService);
//# sourceMappingURL=auth.service.js.map