import { HttpService } from '@nestjs/axios';
export declare class HotelScraperService {
    private readonly httpService;
    constructor(httpService: HttpService);
    private parseHotelPage;
    scrapeHotel(url: string, maxReviewPages?: number): Promise<any>;
}
