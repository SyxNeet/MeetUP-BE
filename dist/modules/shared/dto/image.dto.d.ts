import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ImageDtoType {
    _id: IdMongodb;
    id: IdMongodb;
    preview: string;
    type: string;
    constructor(image: any);
}
