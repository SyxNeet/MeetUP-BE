import { HttpService } from '@nestjs/axios';
import { ToursService } from '@modules/tours/tours.service';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ConfigService } from '@nestjs/config';
import { Cache } from '@nestjs/cache-manager';
import { IdMongodb } from '@modules/shared/types/common.type';
export declare class TripadvisorService {
    private readonly tour_repository;
    private readonly httpService;
    private readonly tourService;
    private readonly configService;
    private cacheService;
    private client;
    constructor(tour_repository: ToursRepositoryInterface, httpService: HttpService, tourService: ToursService, configService: ConfigService, cacheService: Cache);
    handleTripadvisor(msg: any): Promise<void>;
    getReview(id: IdMongodb): Promise<any>;
}
