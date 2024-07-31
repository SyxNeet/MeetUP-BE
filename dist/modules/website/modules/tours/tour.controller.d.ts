import { RelatedDto, ReviewOverviewDto, SearchDto } from '@modules/app/dto/search.dto';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { SearchAutoCompalteDto } from './dto/req.autocomplate.dto';
import { SearchFilterDto } from './dto/req.filter.dto';
import { GetTourGiftDto } from './dto/req.tourgift.dto';
import { WebTourService } from './tour.service';
import { TripadvisorService } from '@modules/tripadvisor/tripadvisor.service';
export declare class WebTourController {
    private readonly mainService;
    private readonly weather_service;
    private readonly tripadvisor_service;
    constructor(mainService: WebTourService, weather_service: ToursWeatherService, tripadvisor_service: TripadvisorService);
    getTourSettingsFillter(req: any): Promise<any>;
    getTourByAutocomplate(query: SearchAutoCompalteDto, headers: CustomeHeaderDTO): Promise<any>;
    getTourFilter(query: SearchFilterDto, headers: CustomeHeaderDTO): Promise<any>;
    getTourById(id: IdMongodb, headers: CustomeHeaderDTO): Promise<any>;
    getTourReviewByIdOverview(id: IdMongodb, query: ReviewOverviewDto): Promise<any>;
    getTourReviewByGoogle(id: IdMongodb, query: ReviewOverviewDto): Promise<any>;
    getTourReviewByTripadvisor(id: IdMongodb, query: ReviewOverviewDto): Promise<any>;
    getTourWeatherById(id: IdMongodb): Promise<any>;
    getTourRelatedById(id: IdMongodb, query: RelatedDto, headers: CustomeHeaderDTO): Promise<any>;
    getTourCalendarById(id: IdMongodb): Promise<any>;
    getTourGiftById(id: IdMongodb, query: GetTourGiftDto, headers: CustomeHeaderDTO): Promise<any>;
    getTourByTravelType(id: IdMongodb, query: SearchDto, headers: CustomeHeaderDTO): Promise<any>;
}
