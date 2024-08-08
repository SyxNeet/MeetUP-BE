import { ConfigService } from '@nestjs/config';
import { Tour } from '../shared/entities/tour.entity';
import { ToursRepositoryInterface } from './interfaces/tours.interface';
import { CreateTourDto } from './dto/create-tour.dto';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { UpdateTourDto } from './dto/update-tour.dto';
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { TourContentService } from '@modules/tour-content/tour.content.service';
import { TourScheduleService } from '@modules/tour-schedule/tour-schedule.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { TourServiceService } from '@modules/tour-service/tour-service.service';
import { RabbitMqService } from '@modules/rabbitmq/rabbitmq.service';
export declare class ToursService extends BaseServiceAbstract<Tour> {
    private readonly configService;
    private readonly main_repository;
    private caslAbilityFactory;
    private readonly content_service;
    private readonly schedule_service;
    private readonly price_service;
    private readonly service_service;
    private readonly rabbitMqService;
    constructor(configService: ConfigService, main_repository: ToursRepositoryInterface, caslAbilityFactory: CaslAbilityFactory, content_service: TourContentService, schedule_service: TourScheduleService, price_service: TourPriceService, service_service: TourServiceService, rabbitMqService: RabbitMqService);
    findAll(filter: any, projection?: string, options?: object): Promise<{
        count: any;
        items: any[];
    }>;
    findOne(id: IdMongodb): Promise<any>;
    createModify(create_dto: CreateTourDto, user: any): Promise<Tour>;
    update_by(id: IdMongodb, update_dto: UpdateTourDto, user: any): Promise<any>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    genContent(id: IdMongodb, lang: string): Promise<any>;
    getTourByTravelType(id: IdMongodb, limit?: number): Promise<any[]>;
}
