import { TourPriceService } from './tour-higlight.service';
import { TourPrice } from './entities/tour.price.entity';
import { CreateTourPriceDto } from './dto/create-tour-price.dto';
import { IdMongodb } from 'src/types/common.type';
import { UpdateTourPriceDto } from './dto/update-tour-price.dto';
export declare class TourPriceController {
    private readonly mainService;
    constructor(mainService: TourPriceService);
    findAll(idTour: IdMongodb, offset: number, limit: number, query: any, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(idTour: IdMongodb, body: CreateTourPriceDto, req: any): Promise<TourPrice>;
    update(id: string, body: UpdateTourPriceDto, req: any): Promise<TourPrice>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
