import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Inject, Injectable } from '@nestjs/common';
import { CreateCurencyDto } from './dto/create-curency.dto';
import { UpdateCurencyDto } from './dto/update-curency.dto';
import { Curency } from './entities/curency.entity';
import { CurencyRepositoryInterface } from './interfaces/curency.interface';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { ResCurencyItem } from './dto/res.curency.dto';

@Injectable()
export class CurencyService extends BaseServiceAbstract<Curency> {
    constructor(
        @Inject('CurencyRepositoryInterface')
        private readonly main_repository: CurencyRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,
    ) {
        super(main_repository);
    }

    async getAll() {
        return await this.main_repository.findAllNoCount({});
    }

    async serviceFilterAll(
        filter?: object,
        projection?: string,
        options?: object
    ) {
        const data = await this.main_repository.findAll(
            filter,
            projection,
            options
        );
        return {
            count: data.count,
            items: data.items.map(item => new ResCurencyItem(item))
        }
    }

    async createBy(idTour: IdMongodb, create_dto: CreateCurencyDto, user): Promise<Curency> {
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
        return tour as Curency;
    }

    async update_by(id: IdMongodb, update_dto: UpdateCurencyDto, user) {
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

    async serviceGetOne(slug: string): Promise<Curency> {
        const text = slug.toUpperCase();
        const getOne: Curency = await this.cacheService.get(
            `curency-${text}`,
        );
        if (getOne) {
            return getOne;
        } else {
            const info = await this.main_repository.findOneByCondition({ slug: text })
            if (info) {
                await this.cacheService.set(
                    `curency-${text}`,
                    info,
                    24 * 60 * 60 * 1000,
                );
                return info;
            } else {
                return null
            }
        }
    }
}
