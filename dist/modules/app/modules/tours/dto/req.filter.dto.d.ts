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
export declare class SearchFilterDto {
    keyword: string;
    travel_type: string;
    duration: number;
    duration_symbol: ESumbol;
    sort: ESort;
    limit: number;
    page: number;
}
