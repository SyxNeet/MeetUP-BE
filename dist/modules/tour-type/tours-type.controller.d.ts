import { ToursTypeService } from './tours-type.service';
import { CreateTourTypeDto } from './dto/create-tour-type.dto';
import { TourType } from './entities/tour.type.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
export declare class ToursTypeController {
    private readonly mainService;
    constructor(mainService: ToursTypeService);
    findAll(offset: number, limit: number, query: any, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(body: CreateTourTypeDto, req: any): Promise<TourType>;
    update(id: string, body: CreateTourTypeDto, req: any): Promise<TourType>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
