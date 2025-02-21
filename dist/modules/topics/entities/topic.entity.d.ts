import { BaseEntity } from '@modules/shared/base/base.entity';
import { HydratedDocument } from 'mongoose';
export type TopicDocument = HydratedDocument<Topic>;
export declare class Topic extends BaseEntity {
    name: string;
    description: string;
}
export declare const TopicSchema: import("mongoose").Schema<Topic, import("mongoose").Model<Topic, any, any, any, import("mongoose").Document<unknown, any, Topic> & Topic & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Topic, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Topic>> & import("mongoose").FlatRecord<Topic> & Required<{
    _id: import("../../shared/types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
