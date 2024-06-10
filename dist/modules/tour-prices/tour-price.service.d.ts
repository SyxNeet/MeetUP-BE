import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TourPrice } from './entities/tour.price.entity';
import { TourPriceRepositoryInterface } from './interfaces/tour-price.interface';
import { CreateTourPriceDto } from './dto/create-tour-price.dto';
import { UpdateTourPriceDto } from './dto/update-tour-price.dto';
export declare class TourPriceService extends BaseServiceAbstract<TourPrice> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TourPriceRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    createBy(idTour: IdMongodb, create_dto: CreateTourPriceDto, user: any): Promise<TourPrice>;
    update_by(id: IdMongodb, update_dto: UpdateTourPriceDto, user: any): Promise<TourPrice>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    findByLangAndTourId(idTour: IdMongodb): Promise<TourPrice[]>;
    findOneById(id: IdMongodb): Promise<TourPrice>;
}
