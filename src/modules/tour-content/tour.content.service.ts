import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { CreateTourContentDto } from './dto/create-content.dto';
import { UpdateTourContentDto } from './dto/update-content.dto';
import { TourContentRepositoryInterface } from './interfaces/tour.content.interface';
import { TourContent } from '@modules/shared/entities/tour-content.entity';

@Injectable()
export class TourContentService extends BaseServiceAbstract<TourContent> {
    constructor(
        @Inject('TourContentRepositoryInterface')
        private readonly main_repository: TourContentRepositoryInterface,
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

    async findByLangAndTourId(idTour: IdMongodb, lang: String): Promise<TourContent> {
        return await this.main_repository.findOneByCondition({
            tourId: idTour,
            lang: lang
        });
    }

    async createBy(idTour: IdMongodb, create_dto: CreateTourContentDto, user): Promise<TourContent> {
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
        return tour as TourContent;
    }

    async update_by(id: IdMongodb, update_dto: UpdateTourContentDto, user) {
        try {
            return this.main_repository.update(id, update_dto);

        } catch (error) {
            throw error;
        }
    }

    async delete(id: IdMongodb, user) {
        try {
            return this.main_repository.softDelete(id);

        } catch (error) {
            throw error;
        }
    }

    async permanentlyDelete(id: IdMongodb, user) {
        try {
            return this.main_repository.permanentlyDelete(id);
        } catch (error) {
            throw error;
        }
    }
}
