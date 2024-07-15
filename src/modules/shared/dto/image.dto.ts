import { IdMongodb } from "@modules/shared/types/common.type";
import { Tour } from "@modules/tours/entities/tour.entity";
import { Image } from "../entities/images.schema";

export class ImageDtoType {
    _id: IdMongodb;
    id: IdMongodb;
    preview: string;
    type: string;

    constructor(image: any) {
        this._id = image._id;
        this.id = image._id;
        this.preview = image?.storage?.domain + image?.path;
        this.type = image?.type;
    }
}
