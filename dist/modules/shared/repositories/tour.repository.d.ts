import { FilterQuery, Model, QueryOptions } from 'mongoose';
import { FindAllResponse, IdMongodb } from '@modules/shared/types/common.type';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { Tour, TourDocument } from '@modules/tours/entities/tour.entity';
export declare class TourRepository extends BaseRepositoryAbstract<TourDocument> implements ToursRepositoryInterface {
    private readonly tour_model;
    constructor(tour_model: Model<TourDocument>);
    findAllWithSubFields(condition: FilterQuery<TourDocument>, projection?: string, populate?: string[] | any): Promise<FindAllResponse<TourDocument>>;
    getUserWithRole(user_id: string): Promise<Tour>;
    updateMo(id: IdMongodb, dto: any): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Tour> & Tour & Required<{
        _id: string | import("mongoose").Schema.Types.ObjectId;
    }>> & import("mongoose").Document<unknown, {}, Tour> & Tour & Required<{
        _id: string | import("mongoose").Schema.Types.ObjectId;
    }>>;
    findAllApp(condition: FilterQuery<TourDocument>, projection?: string | object, options?: QueryOptions<TourDocument>): Promise<FindAllResponse<Tour>>;
}
