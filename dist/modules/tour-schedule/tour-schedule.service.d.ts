import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateTourScheduleDto } from './dto/create-tour-schedule.dto';
import { UpdateTourScheduleDto } from './dto/update-tour-schedule.dto';
import { TourSchedule } from './entities/tour.schedule.entity';
import { TourScheduleRepositoryInterface } from './interfaces/tour-schedule.interface';
export declare class TourScheduleService extends BaseServiceAbstract<TourSchedule> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TourScheduleRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    createBy(idTour: IdMongodb, create_dto: CreateTourScheduleDto, user: any): Promise<TourSchedule>;
    update_by(id: IdMongodb, update_dto: UpdateTourScheduleDto, user: any): Promise<TourSchedule>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    findByLangAndTourId(idTour: IdMongodb, projection?: string, options?: any): Promise<TourSchedule[]>;
}
