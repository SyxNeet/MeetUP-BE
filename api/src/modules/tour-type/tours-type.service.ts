import { Inject, Injectable } from '@nestjs/common';
import { CreateTourTypeDto } from './dto/create-tour-type.dto';
import { TourType } from './entities/tour.type.entity';
import { TourTypeRepositoryInterface } from './interfaces/tour-type.interface';
import { BaseServiceAbstract } from 'src/services/base/base.abstract.service';
import { User } from '@modules/users/entities/user.entity';
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { Action } from 'src/types/common.type';

@Injectable()
export class ToursTypeService extends BaseServiceAbstract<TourType> {
    constructor(
        @Inject('TourTypeRepositoryInterface')
        private readonly main_repository: TourTypeRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory

    ) {
        super(main_repository);
    }

    async findAll(
        filter?: object,
        projection?: string
    ) {
        return [] as any;
    }


    async create(create_dto: CreateTourTypeDto): Promise<TourType> {
        try {
            const tour = await this.main_repository.create(create_dto);
            return tour as TourType;
        } catch (error) {
            throw error;
        }
    }
    async update_by(id, create_dto: CreateTourTypeDto, user) {
        try {

            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new TourType();
            tour_check.author = tour.author + '';
            return ability.can(Action.Update, tour_check); // true
            // const tour = await this.main_repository.create(create_dto);
            // return tour as TourType;
        } catch (error) {
            throw error;
        }
    }

}
