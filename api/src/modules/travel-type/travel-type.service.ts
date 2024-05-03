import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { CreateTravelTypeDto } from './dto/create-travel-type.dto';
import { UpdateTravelTypeDto } from './dto/update-travel-type.dto';
import { TravelType } from './entities/travel.type.entity';
import { TravelTypeRepositoryInterface } from './interfaces/travel-type.interface';

@Injectable()
export class TravelTypeService extends BaseServiceAbstract<TravelType> {
    constructor(
        @Inject('TravelTypeRepositoryInterface')
        private readonly main_repository: TravelTypeRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory
    ) {
        super(main_repository);
    }

    async create(create_dto: CreateTravelTypeDto): Promise<TravelType> {
        try {
            const tour = await this.main_repository.create(create_dto);
            return tour as TravelType;
        } catch (error) {
            throw error;
        }
    }
    async update_by(id: IdMongodb, update_dto: UpdateTravelTypeDto, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const main_check = new TravelType();
            main_check.author = tour.author;
            if (ability.can(Action.Update, main_check)) {
                return this.main_repository.update(id, update_dto);
            } else {
                throw new BadRequestException('Wrong permission!!', 'not-permission');
            }
        } catch (error) {
            throw error;
        }
    }

    async delete(id: IdMongodb, user) {
        try {

            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const main_check = new TravelType();
            main_check.author = tour.author;
            if (ability.can(Action.Delete, main_check)) {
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
            const main_check = new TravelType();
            main_check.author = tour.author;
            if (ability.can(Action.PerDelete, main_check)) {
                return this.main_repository.permanentlyDelete(id);
            } else {
                throw new BadRequestException('Wrong permission!!', 'not-permission');
            }
        } catch (error) {
            throw error;
        }
    }
}
