import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { TourContentRepositoryInterface } from '@modules/tour-content/interfaces/tour.content.interface';
import { TourContent, TourContentDocument } from '@modules/tour-content/entities/tour.content.entity';

@Injectable()
export class TourContentRepository
    extends BaseRepositoryAbstract<TourContentDocument>
    implements TourContentRepositoryInterface {
    constructor(
        @InjectModel(TourContent.name)
        private readonly main_model: Model<TourContentDocument>,
    ) {
        super(main_model);
    }

}
