import { SearchDto } from './dto/search.dto';
import { ToursService } from '@modules/tours/tours.service';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ResTourByTravelType } from './dto/res.search.dto';
import { ConfigService } from '@nestjs/config';
export declare class AppService {
    private readonly main_repository;
    private tourService;
    private readonly configService;
    constructor(main_repository: ToursRepositoryInterface, tourService: ToursService, configService: ConfigService);
    getHomeTour(): Promise<any>;
    getTourByTravelTour(id: IdMongodb, body: SearchDto): Promise<{
        type: string;
        count: number;
        items: ResTourByTravelType[];
    }>;
}
