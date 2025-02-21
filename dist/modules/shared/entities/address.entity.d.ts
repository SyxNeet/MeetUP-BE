import { BaseEntity } from '@modules/shared/base/base.entity';
import { HydratedDocument } from 'mongoose';
export type AddressDocument = HydratedDocument<Address>;
export declare class Address extends BaseEntity {
    street?: string;
    state: string;
    city: string;
    postal_code?: number;
    country: string;
}
export declare const AddressSchema: import("mongoose").Schema<Address, import("mongoose").Model<Address, any, any, any, import("mongoose").Document<unknown, any, Address> & Address & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Address, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Address>> & import("mongoose").FlatRecord<Address> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
