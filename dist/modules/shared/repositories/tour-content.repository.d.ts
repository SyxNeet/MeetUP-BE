import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { TourContentRepositoryInterface } from '@modules/tour-content/interfaces/tour.content.interface';
import { TourContentDocument } from '@modules/tour-content/entities/tour.content.entity';
export declare class TourContentRepository extends BaseRepositoryAbstract<TourContentDocument> implements TourContentRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<TourContentDocument>);
}
