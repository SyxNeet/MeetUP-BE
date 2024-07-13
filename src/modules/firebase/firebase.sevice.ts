import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Inject, Injectable } from '@nestjs/common';
import { CreateFirebaseTokenDto } from './dto/create-firebase.dto';
import { UpdateFirebaseTokenDto } from './dto/update-firebase.dto';
import { FirebaseTokenRepositoryInterface } from './interfaces/firebase-token.interface';
import { FirebaseToken } from '../shared/entities/firebase-token.entity';

@Injectable()
export class FirebaseTokenService extends BaseServiceAbstract<FirebaseToken> {
    constructor(
        @Inject('FirebaseTokenRepositoryInterface')
        private readonly main_repository: FirebaseTokenRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory
    ) {
        super(main_repository);
    }

    async getAll() {
        return await this.main_repository.findAllNoCount({});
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

    async createBy(idTour: IdMongodb, create_dto: CreateFirebaseTokenDto, user): Promise<FirebaseToken> {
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
        return tour as FirebaseToken;
    }

    async update_by(id: IdMongodb, update_dto: UpdateFirebaseTokenDto, user) {
        try {

            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            // const tour_check = new Lang();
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
            // const tour_check = new Lang();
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
            // const tour_check = new Lang();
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

    async findByLangAndTourId(idTour: IdMongodb) {
        return await this.main_repository.findAllNoCount({
            tourId: idTour,
        });
    }
}
