import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ImageDtoType {
    id: IdMongodb;
    preview: string;
    type: string;
    constructor(image: any);
}
