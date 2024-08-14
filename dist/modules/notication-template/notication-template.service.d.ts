import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Cache } from '@nestjs/cache-manager';
import { ConfigService } from '@nestjs/config';
import { NoticationTemplate } from '../shared/entities/notication-template.entity';
import { CreateNoticationTemplateDto } from './dto/create-notication-template.dto';
import { CMSGetNoticationTemplateDto } from './dto/req.notication-template.dto';
import { NoticationTemplateRepositoryInterface } from './interfaces/notication-template.interface';
import { RabbitMqService } from '@modules/rabbitmq/rabbitmq.service';
export declare class NoticationTemplateService extends BaseServiceAbstract<NoticationTemplate> {
    private readonly main_repository;
    private readonly configService;
    private readonly rabbitMqService;
    private cacheService;
    constructor(main_repository: NoticationTemplateRepositoryInterface, configService: ConfigService, rabbitMqService: RabbitMqService, cacheService: Cache);
    getAll(query: CMSGetNoticationTemplateDto, user: any): Promise<{
        count: number;
        items: any[];
    }>;
    createModify(create_dto: CreateNoticationTemplateDto, user: any): Promise<NoticationTemplate>;
    update(id: IdMongodb, update_dto: any): Promise<any>;
    sendNoti(id: IdMongodb): Promise<boolean>;
    findOne(id: IdMongodb): Promise<any>;
    serviceDelteNoticationTemplate(id: IdMongodb, user: any): Promise<{
        status: boolean;
        messager: string;
    }>;
    serviceCheckNoticationTemplate(id: IdMongodb, user: any): Promise<boolean>;
    genContent(id: IdMongodb, lang: string): Promise<any>;
}
