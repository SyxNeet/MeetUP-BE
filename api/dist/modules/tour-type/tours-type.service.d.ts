import { CreateTourTypeDto } from './dto/create-tour-type.dto';
import { TourType } from './entities/tour.type.entity';
import { TourTypeRepositoryInterface } from './interfaces/tour-type.interface';
import { BaseServiceAbstract } from 'src/services/base/base.abstract.service';
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
export declare class ToursTypeService extends BaseServiceAbstract<TourType> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TourTypeRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    findAll(filter?: object, projection?: string): Promise<any>;
    create(create_dto: CreateTourTypeDto): Promise<TourType>;
    update_by(id: any, create_dto: CreateTourTypeDto, user: any): Promise<boolean>;
}
