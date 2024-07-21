import { TripadvisorService } from './tripadvisor.service';
export declare class TripadvisorController {
    private readonly hotelScraperService;
    constructor(hotelScraperService: TripadvisorService);
    scrapeHotel(url: string, maxReviewPages?: number): Promise<any>;
}
