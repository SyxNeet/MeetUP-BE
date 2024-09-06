import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateTourContentDto } from './dto/create-content.dto';
import { UpdateTourContentDto } from './dto/update-content.dto';
import { TourContentRepositoryInterface } from './interfaces/tour.content.interface';
import { TourContent } from '@modules/shared/entities/tour-content.entity';
export declare class TourContentService extends BaseServiceAbstract<TourContent> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TourContentRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    findByLangAndTourId(idTour: IdMongodb, lang: String): Promise<TourContent>;
    createBy(idTour: IdMongodb, create_dto: CreateTourContentDto, user: any): Promise<TourContent>;
    update_by(id: IdMongodb, update_dto: UpdateTourContentDto, user: any): Promise<TourContent>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
}
