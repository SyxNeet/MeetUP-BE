import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateTravelTypeDto } from './dto/create-travel-type.dto';
import { UpdateTravelTypeDto } from './dto/update-travel-type.dto';
import { TravelType } from './entities/travel.type.entity';
import { TravelTypeRepositoryInterface } from './interfaces/travel-type.interface';
export declare class TravelTypeService extends BaseServiceAbstract<TravelType> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TravelTypeRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    create(create_dto: CreateTravelTypeDto): Promise<TravelType>;
    update_by(id: IdMongodb, update_dto: UpdateTravelTypeDto, user: any): Promise<TravelType>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
}
