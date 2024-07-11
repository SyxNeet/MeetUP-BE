import { HotelScraperService } from './hotel-scraper.service';
export declare class HotelScraperController {
    private readonly hotelScraperService;
    constructor(hotelScraperService: HotelScraperService);
    scrapeHotel(url: string, maxReviewPages?: number): Promise<any>;
}
