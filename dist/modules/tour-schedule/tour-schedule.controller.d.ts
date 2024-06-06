import { TourScheduleService } from './tour-schedule.service';
import { TourSchedule } from './entities/tour.schedule.entity';
import { CreateTourScheduleDto } from './dto/create-tour-schedule.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { UpdateTourScheduleDto } from './dto/update-tour-schedule.dto';
export declare class TourScheduleController {
    private readonly mainService;
    constructor(mainService: TourScheduleService);
    findAll(idTour: IdMongodb, offset: number, limit: number, query: any, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(idTour: IdMongodb, body: CreateTourScheduleDto, req: any): Promise<TourSchedule>;
    update(id: string, body: UpdateTourScheduleDto, req: any): Promise<TourSchedule>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
