import mongoose, { HydratedDocument } from 'mongoose';
export type AddressDocument = HydratedDocument<Address>;
export declare class Address {
    zip: string;
    city: string;
    state: string;
    country: string;
    street_address: string;
}
export declare const AddressSchema: mongoose.Schema<Address, mongoose.Model<Address, any, any, any, mongoose.Document<unknown, any, Address> & Address & {
    _id: mongoose.Types.ObjectId;
}, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Address, mongoose.Document<unknown, {}, mongoose.FlatRecord<Address>> & mongoose.FlatRecord<Address> & {
    _id: mongoose.Types.ObjectId;
}>;
