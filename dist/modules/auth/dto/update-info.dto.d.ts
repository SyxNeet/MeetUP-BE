import { Curency } from '@modules/curency/entities/curency.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
export declare class UpdateInfoSettingDto {
    name: string;
    provider_code: string;
    phone: string;
    lang: Lang;
    curency: Curency;
    whatsapp_contact: string;
    notication: boolean;
    localtion: boolean;
    birthday: string;
}
