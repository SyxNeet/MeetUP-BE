import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TourService } from './entities/tour.service.entity';
import { TourServiceRepositoryInterface } from './interfaces/tour-service.interface';
import { CreateTourServiceDto } from './dto/create-tour-service.dto';
import { UpdateTourServiceDto } from './dto/update-tour-service.dto';
export declare class TourServiceService extends BaseServiceAbstract<TourService> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TourServiceRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    createBy(idTour: IdMongodb, create_dto: CreateTourServiceDto, user: any): Promise<TourService>;
    update_by(id: IdMongodb, update_dto: UpdateTourServiceDto, user: any): Promise<TourService>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    findByLangAndTourId(idTour: IdMongodb): Promise<TourService[]>;
    findOneById(id: IdMongodb): Promise<TourService>;
}
