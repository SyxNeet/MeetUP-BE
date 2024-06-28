import { ObjectId } from "mongoose";
export declare enum SORT_TYPE {
    'DESC' = "desc",
    'ASC' = "acs"
}
export type FindAllResponse<T> = {
    count: number;
    items: T[];
};
export type SortParams = {
    sort_by: string;
    sort_type: SORT_TYPE;
};
export type SearchParams = {
    keywork: string;
    field: string;
};
export type PaginateParams = {
    offset: number;
    limit: number;
};
export type IdMongodb = string | ObjectId;
export declare enum LANGUAGES {
    ENGLISH = "English",
    FRENCH = "French",
    JAPANESE = "Japanese",
    KOREAN = "Korean",
    SPANISH = "Spanish",
    VN = "Vietnamese"
}
export declare enum Action {
    Manage = "manage",
    Create = "create",
    Read = "read",
    Update = "update",
    Delete = "delete",
    PerDelete = "permanentlyDelete"
}
