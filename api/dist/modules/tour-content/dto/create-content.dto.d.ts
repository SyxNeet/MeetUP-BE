import { LANGUAGES } from '@modules/shared/types/common.type';
export declare class CreateTourContentDto {
    name: string;
    lang?: LANGUAGES;
    description: string;
    content: string;
    highlight?: string[];
}
