import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from 'src/services/base/base.abstract.service';
import { IdMongodb } from 'src/types/common.type';
import { CreateTourPriceDto } from './dto/create-tour-price.dto';
import { UpdateTourPriceDto } from './dto/update-tour-price.dto';
import { TourPrice } from './entities/tour.price.entity';
import { TourPriceRepositoryInterface } from './interfaces/tour-price.interface';
export declare class TourPriceService extends BaseServiceAbstract<TourPrice> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TourPriceRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    createBy(idTour: IdMongodb, create_dto: CreateTourPriceDto, user: any): Promise<TourPrice>;
    update_by(id: IdMongodb, update_dto: UpdateTourPriceDto, user: any): Promise<TourPrice>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
}
