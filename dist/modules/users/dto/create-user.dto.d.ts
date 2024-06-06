import { CreateAddressDto } from './create-address.dto';
import { LANGUAGES } from '@modules/shared/types/common.type';
export declare class CreateUserDto {
    first_name: string;
    last_name: string;
    email: string;
    username: string;
    phone_number?: string;
    password: string;
    address?: CreateAddressDto[];
    interested_languages?: LANGUAGES[];
}
