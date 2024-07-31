import { IdMongodb } from '@modules/shared/types/common.type';
export declare enum APP_TOUR_FILTER_SETTING {
    TRAVEL_MODE = "travel_type",
    KEY_MODE = "search"
}
export declare enum ESumbol {
    "All" = "all",
    Equal = "=",
    Low = "<",
    High = ">"
}
export declare enum ESort {
    "All" = "all",
    "Price_ASC" = "price_asc",
    "Price_DESC" = "price_desc",
    "Rate_ASC" = "rate_asc",
    "Rate_DESC" = "rate_desc"
}
export declare class SearchGiftFilterDto {
    locationId: IdMongodb;
    limit: number;
    page: number;
}
