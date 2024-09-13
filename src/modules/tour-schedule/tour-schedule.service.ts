import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { CreateTourScheduleDto } from './dto/create-tour-schedule.dto';
import { UpdateTourScheduleDto } from './dto/update-tour-schedule.dto';
import { TourSchedule } from './entities/tour.schedule.entity';
import { TourScheduleRepositoryInterface } from './interfaces/tour-schedule.interface';

@Injectable()
export class TourScheduleService extends BaseServiceAbstract<TourSchedule> {
    constructor(
        @Inject('TourScheduleRepositoryInterface')
        private readonly main_repository: TourScheduleRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory
    ) {
        super(main_repository);
    }

    // async findAll(
    //     filter?: object,
    //     projection?: string
    // ) {
    //     return await this.tour_repository.findAllWithSubFields(
    //         filter,
    //         projection,
    //         ['role'],
    //     );
    // }

    async createBy(idTour: IdMongodb, create_dto: CreateTourScheduleDto, user): Promise<TourSchedule> {
        // let user_role = await this.user_roles_service.findOneByCondition({
        //   name: USER_ROLE.USER,
        // });
        // if (!user_role) {
        //   user_role = await this.user_roles_service.create({
        //     name: USER_ROLE.USER,
        //   });
        // }
        const tour = await this.main_repository.create({
            ...create_dto,
            ...{
                author: user._id
            }
            //   role: user_role,
        });
        return tour as TourSchedule;
    }

    async update_by(id: IdMongodb, update_dto: UpdateTourScheduleDto, user) {
        try {

            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new TourSchedule();
            // tour_check.author = tour.author;
            // if (ability.can(Action.Update, tour_check)) {
            return this.main_repository.update(id, update_dto as any);
            // } else {
            //     throw new BadRequestException('Wrong permission!!', 'not-permission');
            // }
        } catch (error) {
            throw error;
        }
    }

    async delete(id: IdMongodb, user) {
        try {

            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new TourSchedule();
            // tour_check.author = tour.author;
            // if (ability.can(Action.Delete, tour_check)) {
            return this.main_repository.softDelete(id);
            // } else {
            //     throw new BadRequestException('Wrong permission!!', 'not-permission');
            // }
        } catch (error) {
            throw error;
        }
    }

    async permanentlyDelete(id: IdMongodb, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new TourSchedule();
            // tour_check.author = tour.author;
            // if (ability.can(Action.PerDelete, tour_check)) {
            return this.main_repository.permanentlyDelete(id);
            // } else {
            //     throw new BadRequestException('Wrong permission!!', 'not-permission');
            // }
        } catch (error) {
            throw error;
        }
    }

    async findByLangAndTourId(idTour: IdMongodb, projection?: string, options?: any) {
        return await this.main_repository.findAllNoCount({
            tourId: idTour,
        }, projection, options);
    }


}
