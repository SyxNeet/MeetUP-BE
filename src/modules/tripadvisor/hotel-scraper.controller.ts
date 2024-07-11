import { Controller, Get, Query } from '@nestjs/common';
import { HotelScraperService } from './hotel-scraper.service';

@Controller('hotel-scraper')
export class HotelScraperController {
    constructor(private readonly hotelScraperService: HotelScraperService) { }

    @Get()
    async scrapeHotel(@Query('url') url: string, @Query('maxReviewPages') maxReviewPages?: number): Promise<any> {
        return this.hotelScraperService.scrapeHotel(url, maxReviewPages);
    }
}
