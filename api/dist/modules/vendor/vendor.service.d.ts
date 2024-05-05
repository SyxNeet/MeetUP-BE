import { CreateVendorDto } from './dto/create-tour-type.dto';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { IdMongodb } from '@modules/shared/types/common.type';
import { UpdateVendorDto } from './dto/update-tour-type.dto';
import { Vendor } from './entities/vendor.entity';
import { VendorRepositoryInterface } from './interfaces/vendor.interface';
export declare class VendorService extends BaseServiceAbstract<Vendor> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: VendorRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    create(create_dto: CreateVendorDto): Promise<Vendor>;
    update_by(id: IdMongodb, update_dto: UpdateVendorDto, user: any): Promise<Vendor>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
}
