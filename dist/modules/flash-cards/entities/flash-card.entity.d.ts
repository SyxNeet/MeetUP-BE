import { BaseEntity } from '@modules/shared/base/base.entity';
import { Topic } from '@modules/topics/entities/topic.entity';
import { User } from '@modules/users/entities/user.entity';
import * as mongoose from 'mongoose';
export type FlashCardDocument = mongoose.HydratedDocument<FlashCard>;
export declare class FlashCard extends BaseEntity {
    vocabulary: string;
    image: string;
    definition: string;
    meaning: string;
    pronunciation?: string;
    examples: string[];
    is_public: boolean;
    user: User;
    topics: Topic[];
}
export declare const FlashCardSchema: mongoose.Schema<FlashCard, mongoose.Model<FlashCard, any, any, any, mongoose.Document<unknown, any, FlashCard> & FlashCard & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, FlashCard, mongoose.Document<unknown, {}, mongoose.FlatRecord<FlashCard>> & mongoose.FlatRecord<FlashCard> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
