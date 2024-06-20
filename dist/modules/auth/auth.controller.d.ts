import { AuthService } from './auth.service';
import { RequestWithUser } from '@modules/shared/types/requests.type';
import { SignUpDto } from './dto/sign-up.dto';
import { SignInDto } from './dto/sign-in.dto';
import { FontEndSendOtpDto, FontEndSignUpDto } from './dto/font-end-sign-up.dto';
import { UpdateInfoDto, UpdateInfoSettingDto } from './dto/update-info.dto';
export declare class AuthController {
    private readonly auth_service;
    constructor(auth_service: AuthService);
    signUp(sign_up_dto: SignUpDto): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    signUpFontend(sign_up_dto: FontEndSignUpDto): Promise<import("rxjs").Observable<import("axios").AxiosResponse<any, any>> | {
        userInfo: import("./dto/user-info.dto").UserInfoDto;
        access_token: string;
        refresh_token: string;
        first_login: boolean;
    }>;
    signUpFontendSendOtp(sign_up_dto: FontEndSendOtpDto): Promise<{
        message: string;
    }>;
    logout(request: RequestWithUser): Promise<boolean>;
    signIn(body: SignInDto, request: RequestWithUser): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    refreshAccessToken(request: RequestWithUser): Promise<{
        access_token: string;
    }>;
    profile(request: RequestWithUser): Promise<import("./dto/user-info.dto").UserInfoDto>;
    updateProfile(body: UpdateInfoDto, request: RequestWithUser): Promise<import("./dto/user-info.dto").UserInfoDto>;
    updateProfileSetting(body: UpdateInfoSettingDto, request: RequestWithUser): Promise<import("./dto/user-info.dto").UserInfoDto>;
}
