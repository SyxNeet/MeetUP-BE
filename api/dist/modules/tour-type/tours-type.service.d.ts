import { CreateTourTypeDto } from './dto/create-tour-type.dto';
import { TourType } from './entities/tour.type.entity';
import { TourTypeRepositoryInterface } from './interfaces/tour-type.interface';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { IdMongodb } from '@modules/shared/types/common.type';
import { UpdateTourTypeDto } from './dto/update-tour-type.dto';
export declare class ToursTypeService extends BaseServiceAbstract<TourType> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TourTypeRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    create(create_dto: CreateTourTypeDto): Promise<TourType>;
    update_by(id: IdMongodb, update_dto: UpdateTourTypeDto, user: any): Promise<TourType>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
}
