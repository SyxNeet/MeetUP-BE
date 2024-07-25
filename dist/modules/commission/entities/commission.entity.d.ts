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
import { BaseEntity } from '@modules/shared/base/base.entity';
import { HydratedDocument } from 'mongoose';
export type CommisisonDocument = HydratedDocument<Commission>;
export declare enum COMMISSION_TYPE {
    COMMISISON = "COMMISISON",
    COMMISSION_FIRST_DEAL = "COMMISSION_FIRST_DEAL"
}
export declare class Commission extends BaseEntity {
    order_id: string;
    commisison: number;
    commisison_type: COMMISSION_TYPE;
}
export declare const CommissionSchema: import("mongoose").Schema<Commission, import("mongoose").Model<Commission, any, any, any, import("mongoose").Document<unknown, any, Commission> & Commission & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Commission, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Commission>> & import("mongoose").FlatRecord<Commission> & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}>>;
export declare const CommisisonSchemaFactory: () => import("mongoose").Schema<Commission, import("mongoose").Model<Commission, any, any, any, import("mongoose").Document<unknown, any, Commission> & Commission & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Commission, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Commission>> & import("mongoose").FlatRecord<Commission> & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}>>;
