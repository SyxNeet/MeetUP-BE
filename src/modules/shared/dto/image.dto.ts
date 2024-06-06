import { IdMongodb } from "@modules/shared/types/common.type";
import { Tour } from "@modules/tours/entities/tour.entity";
import { Image } from "../entities/images.schema";

export class ImageDtoType {
    id: IdMongodb;
    preview: string;
    type: string;

    constructor(image: any) {
        this.id = image._id;
        this.preview = image?.storage?.domain + image?.path;
        this.type = image?.type;
    }
}
