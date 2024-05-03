import { BadRequestException, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateTourTypeDto } from './dto/create-tour-type.dto';
import { TourType } from './entities/tour.type.entity';
import { TourTypeRepositoryInterface } from './interfaces/tour-type.interface';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { User } from '@modules/users/entities/user.entity';
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { UpdateTourTypeDto } from './dto/update-tour-type.dto';

@Injectable()
export class ToursTypeService extends BaseServiceAbstract<TourType> {
    constructor(
        @Inject('TourTypeRepositoryInterface')
        private readonly main_repository: TourTypeRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory

    ) {
        super(main_repository);
    }

    async create(create_dto: CreateTourTypeDto): Promise<TourType> {
        try {
            const tour = await this.main_repository.create(create_dto);
            return tour as TourType;
        } catch (error) {
            throw error;
        }
    }

    async update_by(id: IdMongodb, update_dto: UpdateTourTypeDto, user) {
        try {

            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new TourType();
            tour_check.author = tour.author;
            if (ability.can(Action.Update, tour_check)) {
                return this.main_repository.update(id, update_dto);
            } else {
                throw new BadRequestException('Wrong permission!!', 'not-permission');
            }
            // const tour = await this.main_repository.create(create_dto);
            // return tour as TourType;
        } catch (error) {
            throw error;
        }
    }

    async delete(id: IdMongodb, user) {
        try {

            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new TourType();
            tour_check.author = tour.author;
            if (ability.can(Action.Delete, tour_check)) {
                return this.main_repository.softDelete(id);
            } else {
                throw new BadRequestException('Wrong permission!!', 'not-permission');
            }
        } catch (error) {
            throw error;
        }
    }

    async permanentlyDelete(id: IdMongodb, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new TourType();
            tour_check.author = tour.author;
            if (ability.can(Action.PerDelete, tour_check)) {
                return this.main_repository.permanentlyDelete(id);
            } else {
                throw new BadRequestException('Wrong permission!!', 'not-permission');
            }
        } catch (error) {
            throw error;
        }
    }
}
