/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose/types/inferschematype" />
/// <reference types="mongoose/types/inferrawdoctype" />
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
import { ReqTourFilterDto } from './dto/req.tour-filter.dto';
import { Model } from 'mongoose';
export declare class ToursService extends BaseServiceAbstract<Tour> {
    protected tourModel: Model<Tour>;
    private readonly configService;
    private readonly main_repository;
    private caslAbilityFactory;
    private readonly content_service;
    private readonly schedule_service;
    private readonly price_service;
    private readonly service_service;
    private readonly rabbitMqService;
    constructor(tourModel: Model<Tour>, configService: ConfigService, main_repository: ToursRepositoryInterface, caslAbilityFactory: CaslAbilityFactory, content_service: TourContentService, schedule_service: TourScheduleService, price_service: TourPriceService, service_service: TourServiceService, rabbitMqService: RabbitMqService);
    findAll(filter: ReqTourFilterDto, projection?: string, options?: object): Promise<any>;
    findOne(id: IdMongodb): Promise<any>;
    findOneBySlug(slug: string): Promise<any>;
    createModify(create_dto: CreateTourDto, user: any): Promise<Tour>;
    update_by(id: IdMongodb, update_dto: UpdateTourDto, user: any): Promise<any>;
    active(id: IdMongodb, user: any): Promise<Tour>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    genContentList(tour_before: any, lang: string): Promise<{
        _id: any;
        id: any;
        slug: any;
        name: any;
        price: any;
        commission: any;
        revenue: any;
        vendorId: any;
        created_at: any;
        updated_at: any;
        status: any;
        is_active: any;
        images: any;
        deleted_at: any;
    }>;
    genContent(id: IdMongodb, lang: string): Promise<any>;
    getTourByTravelType(id: IdMongodb, limit?: number): Promise<any[]>;
}
