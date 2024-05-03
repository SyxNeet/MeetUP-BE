import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateTourHighlightDto } from './dto/create-tour-highlight.dto';
import { UpdateTourHighlightDto } from './dto/update-tour-highlight.dto';
import { TourHighlight } from './entities/tour.highlight.entity';
import { TourHighlightRepositoryInterface } from './interfaces/tour-highlight.interface';
export declare class TourHighlightService extends BaseServiceAbstract<TourHighlight> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TourHighlightRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    createBy(idTour: IdMongodb, create_dto: CreateTourHighlightDto, user: any): Promise<TourHighlight>;
    update_by(id: IdMongodb, update_dto: UpdateTourHighlightDto, user: any): Promise<TourHighlight>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
}
