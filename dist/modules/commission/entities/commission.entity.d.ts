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
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Commission, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Commission>> & import("mongoose").FlatRecord<Commission> & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
export declare const CommisisonSchemaFactory: () => import("mongoose").Schema<Commission, import("mongoose").Model<Commission, any, any, any, import("mongoose").Document<unknown, any, Commission> & Commission & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Commission, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Commission>> & import("mongoose").FlatRecord<Commission> & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
