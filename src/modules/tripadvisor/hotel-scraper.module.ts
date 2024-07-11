import { Module } from '@nestjs/common';
import { HotelScraperService } from './hotel-scraper.service';
import { HotelScraperController } from './hotel-scraper.controller';
import { HttpModule } from '@nestjs/axios';

@Module({
    imports: [HttpModule],
    controllers: [HotelScraperController],
    providers: [HotelScraperService],
})
export class HotelScraperModule { }
