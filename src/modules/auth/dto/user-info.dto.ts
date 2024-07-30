import { Curency } from '@modules/curency/entities/curency.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
import { LANGUAGES } from '@modules/shared/types/common.type';
import { UserRole } from '@modules/user-roles/entities/user-role.entity';
import { Address } from '@modules/shared/entities/address.entity';
import {
    IsEmail,
    IsNotEmpty,
    IsStrongPassword,
    MaxLength,
} from 'class-validator';
import { User } from '@modules/shared/entities/user.entity';
import { Files } from '@modules/files/entities/files.entity';
export class UserInfoDto {
    name: string
    email: string
    interested_languages: LANGUAGES[]
    username: string
    avatar: string
    price: number
    role: UserRole
    stripe_customer_id: string
    address: Address[];
    created_at: Date
    updated_at: Date
    phone: string
    first_login: boolean
    curency: Curency
    lang: Lang
    provider_code: Record<string, any>
    whatsapp_contact: string
    notication: boolean
    localtion: boolean
    isFirstOrder: boolean
    birthday: string
    options: Record<string, any>

    constructor(user: User, other?: any) {
        this.name = user?.name
        this.email = user?.email
        this.interested_languages = user?.interested_languages
        this.username = user?.username
        this.avatar = user?.avatar
        this.price = user?.price
        this.role = user?.role
        this.stripe_customer_id = user?.stripe_customer_id
        this.address = user?.address
        this.phone = user?.phone
        this.first_login = user?.first_login
        this.created_at = user?.created_at
        this.updated_at = user?.updated_at;
        this.curency = user?.curency;
        this.lang = user?.lang;
        this.provider_code = user?.provider_code;
        this.whatsapp_contact = user?.whatsapp_contact;
        this.notication = user?.notication;
        this.localtion = user?.localtion;
        this.isFirstOrder = other?.isFirstDeal ? other?.isFirstDeal : false;
        this.birthday = user?.birthday;
        this.options = {
            email: false,
            whatsapp: false,
        }
        if (user?.google || user.apple) {
            this.options.email = true
        }
        if (user?.whatsapp) {
            this.options.whatsapp = true
        }
    }
}
