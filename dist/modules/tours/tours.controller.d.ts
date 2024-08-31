import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateTourDto } from './dto/create-tour.dto';
import { UpdateTourDto } from './dto/update-tour.dto';
import { Tour } from '../shared/entities/tour.entity';
import { ToursService } from './tours.service';
import { ReqTourFilterDto } from './dto/req.tour-filter.dto';
export declare class ToursController {
    private readonly mainService;
    constructor(mainService: ToursService);
    findAll(query: ReqTourFilterDto, req: any): Promise<any>;
    GetBySlug(slug: string): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(body: CreateTourDto, req: any): Promise<Tour>;
    update(id: string, body: UpdateTourDto, req: any): Promise<any>;
    activeTour(id: string, req: any): Promise<Tour>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
