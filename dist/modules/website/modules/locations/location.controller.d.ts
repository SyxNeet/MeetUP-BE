import { AppLocationService } from './location.service';
import { RelatedDto } from '@modules/app/dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { GetTourGiftDto } from '../tours/dto/req.tourgift.dto';
export declare class AppLocationController {
    private readonly mainService;
    constructor(mainService: AppLocationService);
    getLocation(req: any, query: RelatedDto): Promise<any>;
    getLocationWeather(id: IdMongodb, req: any): Promise<any>;
    getLocationEelated(id: IdMongodb, req: any, query: RelatedDto): Promise<any>;
    getLocationGiftById(id: IdMongodb, req: any, query: GetTourGiftDto, headers: CustomeHeaderDTO): Promise<any>;
    getLocationById(id: IdMongodb, req: any): Promise<any>;
}
