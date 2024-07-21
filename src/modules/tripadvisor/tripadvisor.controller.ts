import { Controller, Get, Query } from '@nestjs/common';
import { TripadvisorService } from './tripadvisor.service';

@Controller('tripadvisor')
export class TripadvisorController {
    constructor(private readonly hotelScraperService: TripadvisorService) { }

    @Get()
    async scrapeHotel(@Query('url') url: string, @Query('maxReviewPages') maxReviewPages?: number): Promise<any> {
    }
}
