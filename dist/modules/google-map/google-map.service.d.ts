import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ToursService } from '@modules/tours/tours.service';
import { Cache } from '@nestjs/cache-manager';
export declare class GoogleMapService {
    private readonly httpService;
    private readonly configService;
    private readonly tour_repository;
    private readonly tourService;
    private cacheService;
    private client;
    constructor(httpService: HttpService, configService: ConfigService, tour_repository: ToursRepositoryInterface, tourService: ToursService, cacheService: Cache);
    placesSearchGoogleText(textQuery: string): Promise<any>;
    getReviewGoogleByPlaceId(id: string): Promise<any>;
    placesSearchText(textQuery: string): Promise<any>;
    handleGoogleReview(msg: any): Promise<void>;
    getReview(id: IdMongodb): Promise<any>;
}
