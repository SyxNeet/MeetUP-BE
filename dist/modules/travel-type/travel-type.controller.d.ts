import { CreateTravelTypeDto } from './dto/create-travel-type.dto';
import { TravelTypeService } from './travel-type.service';
import { TravelType } from './entities/travel.type.entity';
import { TravelStyleFilterDto } from './dto/req.fillter.dto';
export declare class TravelTypeController {
    private readonly mainService;
    constructor(mainService: TravelTypeService);
    findAll(query: TravelStyleFilterDto, req: any): Promise<any>;
    GetById(id: string): Promise<any>;
    create(body: CreateTravelTypeDto, req: any): Promise<TravelType>;
    update(id: string, body: CreateTravelTypeDto, req: any): Promise<TravelType>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
