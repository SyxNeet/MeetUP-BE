import { BadRequestException, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateVendorDto } from './dto/create-tour-type.dto';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { User } from '@modules/users/entities/user.entity';
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { UpdateVendorDto } from './dto/update-tour-type.dto';
import { Vendor } from './entities/vendor.entity';
import { VendorRepositoryInterface } from './interfaces/vendor.interface';

@Injectable()
export class VendorService extends BaseServiceAbstract<Vendor> {
    constructor(
        @Inject('VendorRepositoryInterface')
        private readonly main_repository: VendorRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory

    ) {
        super(main_repository);
    }

    async create(create_dto: CreateVendorDto): Promise<Vendor> {
        try {
            const tour = await this.main_repository.create(create_dto);
            return tour as Vendor;
        } catch (error) {
            throw error;
        }
    }

    async update_by(id: IdMongodb, update_dto: UpdateVendorDto, user) {
        try {

            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new Vendor();
            tour_check.author = tour.author;
            if (ability.can(Action.Update, tour_check)) {
                return this.main_repository.update(id, update_dto);
            } else {
                throw new BadRequestException('Wrong permission!!', 'not-permission');
            }
            // const tour = await this.main_repository.create(create_dto);
            // return tour as Vendor;
        } catch (error) {
            throw error;
        }
    }

    async delete(id: IdMongodb, user) {
        try {

            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new Vendor();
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
            const tour_check = new Vendor();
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
