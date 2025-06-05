import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model, PopulateOptions, QueryOptions, ProjectionType } from 'mongoose';
import { FindAllResponse, IdMongodb } from '@modules/shared/types/common.type';
import { BaseRepositoryAbstract } from './base.abstract.repository';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { Tour, TourDocument } from '@modules/shared/entities/tour.entity';

@Injectable()
export class TourRepository
    extends BaseRepositoryAbstract<TourDocument>
    implements ToursRepositoryInterface {
    constructor(
        @InjectModel(Tour.name)
        private readonly tour_model: Model<TourDocument>,
    ) {
        super(tour_model);
    }

    async findAllWithSubFields(
        condition: FilterQuery<TourDocument>,
        projection?: string,
        populate?: string[] | any,
    ): Promise<FindAllResponse<TourDocument>> {
        const [count, items] = await Promise.all([
            this.tour_model.countDocuments({ ...condition, deleted_at: null }),
            this.tour_model
                .find({ ...condition, deleted_at: null }, projection)
                .populate(populate),
        ]);
        return {
            count,
            items,
        };
    }

    async getUserWithRole(user_id: string): Promise<Tour> {
        return await this.tour_model
            .findById(user_id, '-password');
        // .populate([{ path: 'role', transform: (role: UserRole) => role?.name }]);
    }

    async updateMo(id: IdMongodb, dto) {
        await this.tour_model
            .updateOne({ _id: id, deleted_at: null } as any, dto)
            .exec();
        return await this.tour_model.findById(id).exec();
    }

    async findAllApp(
        condition: FilterQuery<TourDocument>,
        projection?: ProjectionType<TourDocument>,
        options?: QueryOptions<TourDocument>,
    ): Promise<FindAllResponse<Tour>> {
        const [count, items] = await Promise.all([
            this.tour_model.countDocuments({ ...condition, deleted_at: null }),
            this.tour_model.find({ ...condition, deleted_at: null }, projection, options),
        ]);
        return {
            count,
            items,
        };
    }
}
