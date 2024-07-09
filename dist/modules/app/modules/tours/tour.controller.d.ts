import { IdMongodb } from '@modules/shared/types/common.type';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { AppTourService } from './tour.service';
import { RelatedDto, ReviewOverviewDto, SearchDto } from '@modules/app/dto/search.dto';
import { SearchAutoCompalteDto } from './dto/req.autocomplate.dto';
import { SearchFilterDto } from './dto/req.filter.dto';
import { GetTourGiftDto } from './dto/req.tourgift.dto';
export declare class AppTourController {
    private readonly mainService;
    private readonly weather_service;
    constructor(mainService: AppTourService, weather_service: ToursWeatherService);
    getTourSettingsFillter(req: any): Promise<any>;
    getTourByAutocomplate(query: SearchAutoCompalteDto, req: any, headers: CustomeHeaderDTO): Promise<any>;
    getTourFilter(query: SearchFilterDto, req: any, headers: CustomeHeaderDTO): Promise<any>;
    getTourById(id: IdMongodb, req: any, headers: CustomeHeaderDTO): Promise<any>;
    getTourReviewByIdOverview(id: IdMongodb, query: ReviewOverviewDto, req: any): Promise<any>;
    getTourReviewByGoogle(id: IdMongodb, query: ReviewOverviewDto, req: any): Promise<any>;
    getTourWeatherById(id: IdMongodb, req: any): Promise<any>;
    getTourRelatedById(id: IdMongodb, query: RelatedDto, headers: CustomeHeaderDTO, req: any): Promise<any>;
    getTourCalendarById(id: IdMongodb, req: any): Promise<any>;
    getTourGiftById(id: IdMongodb, query: GetTourGiftDto, headers: CustomeHeaderDTO, req: any): Promise<any>;
    getTourByTravelType(id: IdMongodb, query: SearchDto, req: any, headers: CustomeHeaderDTO): Promise<any>;
}
