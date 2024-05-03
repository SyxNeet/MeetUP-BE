import { ToursService } from './tours.service';
import { Tour } from './entities/tour.entity';
import { CreateTourDto } from './dto/create-tour.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { UpdateTourDto } from './dto/update-tour.dto';
export declare class ToursController {
    private readonly mainService;
    constructor(mainService: ToursService);
    findAll(offset: number, limit: number, query: any, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(body: CreateTourDto, req: any): Promise<Tour>;
    update(id: string, body: UpdateTourDto, req: any): Promise<any>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
