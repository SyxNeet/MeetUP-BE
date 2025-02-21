import mongoose, { HydratedDocument, Model } from 'mongoose';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { UserRole } from '@modules/user-roles/entities/user-role.entity';
import { FlashCardDocument } from '@modules/flash-cards/entities/flash-card.entity';
import { CollectionDocument } from '@modules/collections/entities/collection.entity';
import { LANGUAGES } from '@modules/shared/types/common.type';
import { Lang } from '@modules/langs/entities/lang.entity';
import { Curency } from '@modules/curency/entities/curency.entity';
import { EStatus } from '@modules/shared/enums/status.enum';
import { Vendor } from '@modules/vendor/entities/vendor.entity';
import { Address } from './address.entity';
import { Files } from '@modules/files/entities/files.entity';
export declare enum GENDER {
    MALE = "Male",
    FEMALE = "Female",
    OTHER = "Other"
}
export type UserDocument = HydratedDocument<User>;
export declare class User extends BaseEntity {
    name: string;
    birthday: string;
    username: string;
    phone: string;
    email: string;
    password: string;
    email_verified_at: string | null;
    address: Address[];
    is_active: EStatus;
    price: number;
    gender: GENDER;
    role: UserRole;
    avatar: string;
    photo: Files;
    interested_languages: LANGUAGES[];
    stripe_customer_id: string;
    current_refresh_token: string;
    google: Record<string, any>;
    facebook: Record<string, any>;
    whatsapp: Record<string, any>;
    apple: Record<string, any>;
    wechat: Record<string, any>;
    last_logout: Date;
    last_login: Date;
    first_login: boolean;
    curency: Curency;
    lang: Lang;
    provider_code: Vendor;
    whatsapp_contact: string;
    notication: boolean;
    localtion: boolean;
    isFirstOrder: boolean;
}
export declare const UserSchema: mongoose.Schema<User, mongoose.Model<User, any, any, any, mongoose.Document<unknown, any, User> & User & Required<{
    _id: import("@modules/shared/types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, User, mongoose.Document<unknown, {}, mongoose.FlatRecord<User>> & mongoose.FlatRecord<User> & Required<{
    _id: import("@modules/shared/types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
export declare const UserSchemaFactory: (flash_card_model: Model<FlashCardDocument>, collection_model: Model<CollectionDocument>) => mongoose.Schema<User, mongoose.Model<User, any, any, any, mongoose.Document<unknown, any, User> & User & Required<{
    _id: import("@modules/shared/types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, User, mongoose.Document<unknown, {}, mongoose.FlatRecord<User>> & mongoose.FlatRecord<User> & Required<{
    _id: import("@modules/shared/types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
