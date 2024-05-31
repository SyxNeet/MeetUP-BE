import { AppService } from './app.service';
import { RelatedDto, ReviewOverviewDto, SearchDto } from './dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
export declare class AppController {
    private readonly mainService;
    constructor(mainService: AppService);
    home(): Promise<any>;
    homeTour(): Promise<any>;
    getTourById(id: IdMongodb, req: any): Promise<any>;
    getTourReviewByIdOverview(id: IdMongodb, query: ReviewOverviewDto, req: any): Promise<any>;
    getTourWeatherById(id: IdMongodb, req: any): Promise<any>;
    getTourRelatedById(id: IdMongodb, query: RelatedDto, req: any): Promise<any>;
    getTourCalendarById(id: IdMongodb, req: any): Promise<any>;
    getTourByTravelType(id: IdMongodb, query: SearchDto, req: any): Promise<any>;
    getAppConfig(): Promise<any>;
}
