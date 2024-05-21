import { AppService } from './app.service';
import { SearchDto } from './dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
export declare class AppController {
    private readonly mainService;
    constructor(mainService: AppService);
    home(): Promise<any>;
    homeTour(): Promise<any>;
    getTourById(id: IdMongodb, req: any): Promise<any>;
    getTourByTravelType(id: IdMongodb, query: SearchDto, req: any): Promise<any>;
}
