import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { UpdateTourCalendarDto } from './dto/update-tour-calendar.dto';
import { TourCalendar } from './entities/tour-calendar.entity';
import { TourCalendarRepositoryInterface } from './interfaces/tour-calendar.interface';
import { CreateTourCalendarDto } from './dto/create-tour-calendar.dto';
export declare class TourCalendarService extends BaseServiceAbstract<TourCalendar> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TourCalendarRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    createAuth(create_dto: CreateTourCalendarDto, user: any): Promise<TourCalendar>;
    update_by(id: IdMongodb, update_dto: UpdateTourCalendarDto, user: any): Promise<TourCalendar>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    findOverviewByTourId(id: IdMongodb, options: any): Promise<import("@modules/shared/types/common.type").FindAllResponse<TourCalendar>>;
}
