import { GoogleMapService } from './google-map.service';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { GetMapPlaceDto } from './dto/get-map.dto';
export declare class GoogleMapController {
    private config_service;
    private readonly mainService;
    private readonly httpService;
    constructor(config_service: ConfigService, mainService: GoogleMapService, httpService: HttpService);
    findAll(query: GetMapPlaceDto, req: any): Promise<any>;
}
