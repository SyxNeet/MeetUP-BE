import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
export declare class GoogleMapService {
    private readonly httpService;
    private readonly config_service;
    constructor(httpService: HttpService, config_service: ConfigService);
    placesSearchGoogleText(textQuery: string): Promise<any>;
    getReviewGoogleByPlaceId(id: string): Promise<any>;
    placesSearchText(textQuery: string): Promise<any>;
}
