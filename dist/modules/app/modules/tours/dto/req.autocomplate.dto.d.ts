export declare enum APP_TOUR_FILTER_SETTING {
    MAINTENANCE_MODE = "default",
    AUTOCOMPLATE_MODE = "search"
}
export declare class SearchAutoCompalteDto {
    protected readonly generateGroups?: () => any[];
    type: APP_TOUR_FILTER_SETTING;
    keyword: string;
}
export declare class QuerySettingFilter {
    type: string;
}
