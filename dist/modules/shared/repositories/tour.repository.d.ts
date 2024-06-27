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
