import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CreateTourReviewDto } from './dto/create-tour-review.dto';
import { UpdateTourReviewDto } from './dto/update-tour-review.dto';
import { TourReview } from './entities/tour.review.entity';
import { TourReviewRepositoryInterface } from './interfaces/tour-review.interface';

@Injectable()
export class ToursReviewService extends BaseServiceAbstract<TourReview> {
    constructor(
        @Inject('TourReviewRepositoryInterface')
        private readonly main_repository: TourReviewRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory

    ) {
        super(main_repository);
    }

    async createAuth(create_dto: CreateTourReviewDto, user): Promise<TourReview> {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.create(create_dto);
            if (ability.can(Action.Update, tour)) {
                return tour as TourReview;
            } else {
                throw new BadRequestException('Wrong permission!!', 'not-permission');
            }
        } catch (error) {
            throw error;
        }
    }

    async update_by(id: IdMongodb, update_dto: UpdateTourReviewDto, user) {
        try {

            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            if (ability.can(Action.Update, tour)) {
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
            if (ability.can(Action.Delete, tour)) {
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
            if (ability.can(Action.PerDelete, tour)) {
                return this.main_repository.permanentlyDelete(id);
            } else {
                throw new BadRequestException('Wrong permission!!', 'not-permission');
            }
        } catch (error) {
            throw error;
        }
    }

    async findOverviewByTourId(id: IdMongodb, options) {
        console.log(id);
        return this.main_repository.findAll({ tourId: id }, null, options);
    }
}
