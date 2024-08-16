import { IdMongodb } from "@modules/shared/types/common.type";
export declare class ResMapPlaceList {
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
    constructor(data: any);
}
