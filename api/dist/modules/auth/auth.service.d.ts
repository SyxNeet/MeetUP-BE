import { User } from '@modules/users/entities/user.entity';
import { UsersService } from '@modules/users/users.service';
import { JwtService } from '@nestjs/jwt';
import { TokenPayload } from './interfaces/token.interface';
import { ConfigService } from '@nestjs/config';
import { SignUpDto } from './dto/sign-up.dto';
import { FontEndSignUpDto } from './dto/font-end-sign-up.dto';
import { HttpService } from '@nestjs/axios';
export declare class AuthService {
    private config_service;
    private readonly users_service;
    private readonly jwt_service;
    private readonly httpService;
    private SALT_ROUND;
    constructor(config_service: ConfigService, users_service: UsersService, jwt_service: JwtService, httpService: HttpService);
    signUp(sign_up_dto: SignUpDto): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    signUpFontend(sign_up_dto: FontEndSignUpDto): Promise<import("rxjs").Observable<import("axios").AxiosResponse<any, any>> | {
        access_token: string;
        refresh_token: string;
    }>;
    signIn(user_id: string, user: User): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    logout(user: User): Promise<boolean>;
    get_profile(user: User): Promise<{
        first_name: string;
        last_name: string;
        email: string;
        interested_languages: import("../shared/types/common.type").LANGUAGES[];
        username: string;
        avatar: string;
        price: number;
        role: import("../user-roles/entities/user-role.entity").UserRole;
        stripe_customer_id: string;
        address: import("../users/entities/address.entity").Address[];
        created_at: Date;
        updated_at: Date;
    }>;
    getAuthenticatedUser(email: string, password: string): Promise<User>;
    private verifyPlainContentWithHashedContent;
    getUserIfRefreshTokenMatched(user_id: string, refresh_token: string): Promise<User>;
    generateAccessToken(payload: TokenPayload): string;
    generateRefreshToken(payload: TokenPayload): string;
    storeRefreshToken(user_id: string, token: string): Promise<void>;
    parseName(input: string): any;
}
