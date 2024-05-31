import { Curency } from '@modules/curency/entities/curency.entity';
import { Lang } from '@modules/langs/entities/lang.entity';
export declare class UpdateInfoDto {
    provider_code: string;
    name: string;
    email: string;
    phone: string;
    lang: Lang;
    curency: Curency;
}
