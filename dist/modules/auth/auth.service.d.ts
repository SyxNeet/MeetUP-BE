import { UsersService } from '@modules/users/users.service';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { FontEndSendOtpDto, FontEndSignUpDto } from './dto/font-end-sign-up.dto';
import { SignUpDto } from './dto/sign-up.dto';
import { TokenPayload } from './interfaces/token.interface';
import { VendorRepositoryInterface } from '@modules/vendor/interfaces/vendor.interface';
import { UserInfoDto } from './dto/user-info.dto';
import { OtpRepositoryInterface } from './interfaces/otp.interface';
import { User } from '@modules/shared/entities/user.entity';
import { AppOrderService } from '@modules/app/modules/orders/order.service';
import { Request } from 'express';
export declare class AuthService {
    private config_service;
    private readonly users_service;
    private readonly jwt_service;
    private readonly httpService;
    private readonly order_Service;
    private readonly otp_repository;
    private readonly vendor_repository;
    private SALT_ROUND;
    constructor(config_service: ConfigService, users_service: UsersService, jwt_service: JwtService, httpService: HttpService, order_Service: AppOrderService, otp_repository: OtpRepositoryInterface, vendor_repository: VendorRepositoryInterface);
    signUp(sign_up_dto: SignUpDto): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    signUpFontend(sign_up_dto: FontEndSignUpDto): Promise<import("rxjs").Observable<import("axios").AxiosResponse<any, any>> | {
        userInfo: UserInfoDto;
        access_token: string;
        refresh_token: string;
        first_login: boolean;
    }>;
    signUpFontendSendOtp(sign_up_dto: FontEndSendOtpDto): Promise<{
        message: string;
    }>;
    signIn(user_id: string, user: User): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    logout(user: User): Promise<boolean>;
    get_profile(user: User): Promise<UserInfoDto>;
    updateProfile(body: any, user: User): Promise<UserInfoDto>;
    getAuthenticatedUser(email: string, password: string): Promise<User>;
    private verifyPlainContentWithHashedContent;
    getUserIfRefreshTokenMatched(user_id: string, refresh_token: string): Promise<User>;
    generateAccessToken(payload: TokenPayload): string;
    generateRefreshToken(payload: TokenPayload): string;
    storeRefreshToken(user_id: string, token: string): Promise<void>;
    parseName(input: string): any;
    getJWTIsPublic(request: Request): Promise<User>;
    parseJwt(token: any): any;
    private extractTokenFromHeader;
}
