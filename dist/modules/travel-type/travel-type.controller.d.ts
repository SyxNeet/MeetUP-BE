import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateTravelTypeDto } from './dto/create-travel-type.dto';
import { TravelTypeService } from './travel-type.service';
import { TravelType } from './entities/travel.type.entity';
export declare class TravelTypeController {
    private readonly mainService;
    constructor(mainService: TravelTypeService);
    findAll(offset: number, limit: number, query: any, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(body: CreateTravelTypeDto, req: any): Promise<TravelType>;
    update(id: IdMongodb, body: CreateTravelTypeDto, req: any): Promise<TravelType>;
    delete(id: IdMongodb, req: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, req: any): Promise<boolean>;
}
