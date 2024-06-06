import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Inject, Injectable } from '@nestjs/common';
import { UpdateTourCalendarDto } from './dto/update-tour-calendar.dto';
import { TourCalendar } from './entities/tour-calendar.entity';
import { TourCalendarRepositoryInterface } from './interfaces/tour-calendar.interface';
import { CreateTourCalendarDto } from './dto/create-tour-calendar.dto';

@Injectable()
export class TourCalendarService extends BaseServiceAbstract<TourCalendar> {
    constructor(
        @Inject('TourCalendarRepositoryInterface')
        private readonly main_repository: TourCalendarRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory

    ) {
        super(main_repository);
    }

    async createAuth(create_dto: CreateTourCalendarDto, user): Promise<TourCalendar> {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.create(create_dto);
            return tour as TourCalendar;
        } catch (error) {
            throw error;
        }
    }

    async update_by(id: IdMongodb, update_dto: UpdateTourCalendarDto, user) {
        try {

            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            return this.main_repository.update(id, update_dto);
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
            return this.main_repository.softDelete(id);
        } catch (error) {
            throw error;
        }
    }

    async permanentlyDelete(id: IdMongodb, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            return this.main_repository.permanentlyDelete(id);
        } catch (error) {
            throw error;
        }
    }

    async findOverviewByTourId(id: IdMongodb, options) {
        console.log(id);
        return this.main_repository.findAll({ tourId: id }, null, options);
    }
}
