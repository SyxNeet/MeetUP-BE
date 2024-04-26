import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Tour } from './entities/tour.entity';
import { ToursRepositoryInterface } from './interfaces/tours.interface';
import { CreateTourDto } from './dto/create-tour.dto';
import { BaseServiceAbstract } from 'src/services/base/base.abstract.service';

@Injectable()
export class ToursService extends BaseServiceAbstract<Tour> {
    constructor(
        @Inject('ToursRepositoryInterface')
        private readonly tour_repository: ToursRepositoryInterface
    ) {
        super(tour_repository);
    }

    async findAll(
        filter?: object,
        projection?: string
    ) {
        return await this.tour_repository.findAllWithSubFields(
            filter,
            projection,
            ['role'],
        );
    }

    async create(create_dto: CreateTourDto): Promise<Tour> {
        // let user_role = await this.user_roles_service.findOneByCondition({
        //   name: USER_ROLE.USER,
        // });
        // if (!user_role) {
        //   user_role = await this.user_roles_service.create({
        //     name: USER_ROLE.USER,
        //   });
        // }
        const tour = await this.tour_repository.create({
            ...create_dto,
            //   role: user_role,
        });
        return tour as Tour;
    }
}
