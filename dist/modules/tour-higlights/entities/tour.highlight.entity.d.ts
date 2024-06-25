import mongoose, { HydratedDocument } from 'mongoose';
import { Lang } from '../../langs/entities/lang.entity';
import { BaseEntity } from '@modules/shared/base/base.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
export type TourHighlightDocument = HydratedDocument<TourHighlight>;
export declare class TourHighlight extends BaseEntity {
    name: string;
    lang: Lang[];
    tourId: IdMongodb;
}
export declare const TourHighlightSchema: mongoose.Schema<TourHighlight, mongoose.Model<TourHighlight, any, any, any, mongoose.Document<unknown, any, TourHighlight> & TourHighlight & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourHighlight, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourHighlight>> & mongoose.FlatRecord<TourHighlight> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
export declare const TourHighlightSchemaFactory: () => mongoose.Schema<TourHighlight, mongoose.Model<TourHighlight, any, any, any, mongoose.Document<unknown, any, TourHighlight> & TourHighlight & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>, any>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, TourHighlight, mongoose.Document<unknown, {}, mongoose.FlatRecord<TourHighlight>> & mongoose.FlatRecord<TourHighlight> & Required<{
    _id: string | mongoose.Schema.Types.ObjectId;
}>>;
