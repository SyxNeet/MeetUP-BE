import { AuthService } from './auth.service';
import { RequestWithUser } from '@modules/shared/types/requests.type';
import { SignUpDto } from './dto/sign-up.dto';
import { SignInDto } from './dto/sign-in.dto';
import { FontEndSignUpDto } from './dto/font-end-sign-up.dto';
export declare class AuthController {
    private readonly auth_service;
    constructor(auth_service: AuthService);
    signUp(sign_up_dto: SignUpDto): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    signUpFontend(sign_up_dto: FontEndSignUpDto): Promise<import("rxjs").Observable<import("axios").AxiosResponse<any, any>> | {
        access_token: string;
        refresh_token: string;
    }>;
    logout(request: RequestWithUser): Promise<boolean>;
    signIn(body: SignInDto, request: RequestWithUser): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    refreshAccessToken(request: RequestWithUser): Promise<{
        access_token: string;
    }>;
    profile(request: RequestWithUser): Promise<{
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
}
