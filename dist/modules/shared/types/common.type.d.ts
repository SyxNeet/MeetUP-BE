/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose/types/inferschematype" />
/// <reference types="mongoose/types/inferrawdoctype" />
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
