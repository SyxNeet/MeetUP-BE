import { ImageDtoType } from "@modules/shared/dto/image.dto";
import { IdMongodb } from "@modules/shared/types/common.type";
import { Tour } from "@modules/shared/entities/tour.entity";

export class ResMapPlaceList {
    id: IdMongodb;
    types: string[];
    formattedAddress: string;
    displayName: {
        text: string;
        languageCode: string;
    };
    location: {
        latitude: number;
        longitude: number;
    };

    // "id": "ChIJoRyG2ZurNTERqRfKcnt_iOc",
    // "types": [
    //     "locality",
    //     "political"
    // ],
    // "formattedAddress": "Hanoi, Vietnam",
    // "location": {
    //     "latitude": 21.0277644,
    //     "longitude": 105.8341598
    // },
    // "displayName": {
    //     "text": "Hanoi",
    //     "languageCode": "en"
    // }

    constructor(data: any) {
        this.id = data?.id;
        this.formattedAddress = data?.address;
        this.displayName = {
            text: data?.name,
            languageCode: "vn"
        };
        this.location = {
            longitude: data?.location?.lng,
            latitude: data?.location?.lat
        }
        this.types = data?.types;
    }
}
