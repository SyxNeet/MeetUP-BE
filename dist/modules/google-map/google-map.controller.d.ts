import { GoogleMapService } from './google-map.service';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { GetMapPlaceDto } from './dto/get-map.dto';
import { RabbitMqService } from '@modules/rabbitmq/rabbitmq.service';
export declare class GoogleMapController {
    private config_service;
    private readonly mainService;
    private readonly httpService;
    private readonly rabbitMqService;
    constructor(config_service: ConfigService, mainService: GoogleMapService, httpService: HttpService, rabbitMqService: RabbitMqService);
    findAll(query: GetMapPlaceDto, req: any): Promise<any>;
    getGoogleReview(id: string, req: any): Promise<any>;
    add(id: string): Promise<any>;
}
