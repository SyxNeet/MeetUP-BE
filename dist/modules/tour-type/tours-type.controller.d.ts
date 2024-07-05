import { ToursTypeService } from './tours-type.service';
import { CreateTourTypeDto } from './dto/create-tour-type.dto';
import { TourType } from './entities/tour.type.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TourStyleFilterDto } from './dto/req.fillter.dto';
export declare class ToursTypeController {
    private readonly mainService;
    constructor(mainService: ToursTypeService);
    findAll(query: TourStyleFilterDto, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(body: CreateTourTypeDto, req: any): Promise<TourType>;
    update(id: string, body: CreateTourTypeDto, req: any): Promise<TourType>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
