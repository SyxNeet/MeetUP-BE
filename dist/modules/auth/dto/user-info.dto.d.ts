import { Curency } from '@modules/curency/entities/curency.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
import { LANGUAGES } from '@modules/shared/types/common.type';
import { UserRole } from '@modules/user-roles/entities/user-role.entity';
import { Address } from '@modules/users/entities/address.entity';
import { User } from '@modules/users/entities/user.entity';
export declare class UserInfoDto {
    name: string;
    email: string;
    interested_languages: LANGUAGES[];
    username: string;
    avatar: string;
    price: number;
    role: UserRole;
    stripe_customer_id: string;
    address: Address[];
    created_at: Date;
    updated_at: Date;
    phone: string;
    first_login: boolean;
    curency: Curency;
    lang: Lang;
    provider_code: string;
    whatsapp_contact: string;
    notication: boolean;
    localtion: boolean;
    isFirstOrder: boolean;
    constructor(user: User);
}
