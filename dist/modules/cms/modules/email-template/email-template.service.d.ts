import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Cache } from '@nestjs/cache-manager';
import { ConfigService } from '@nestjs/config';
import { EmailTemplate } from '@modules/shared/entities/email-template.entity';
import { CreateEmailTemplateDto } from './dto/create-email-template.dto';
import { CMSGetEmailTemplateDto } from './dto/req.email-template.dto';
import { EmailTemplateRepositoryInterface } from './interfaces/email-template.interface';
export declare class EmailTemplateService extends BaseServiceAbstract<EmailTemplate> {
    private readonly main_repository;
    private readonly configService;
    private cacheService;
    constructor(main_repository: EmailTemplateRepositoryInterface, configService: ConfigService, cacheService: Cache);
    getAll(query: CMSGetEmailTemplateDto, user: any): Promise<{
        count: number;
        items: any[];
    }>;
    createModify(create_dto: CreateEmailTemplateDto, user: any): Promise<EmailTemplate>;
    update(id: IdMongodb, update_dto: any): Promise<any>;
    findOne(id: IdMongodb): Promise<any>;
    serviceDelteEmailTemplate(id: IdMongodb, user: any): Promise<{
        status: boolean;
        messager: string;
    }>;
    serviceCheckEmailTemplate(id: IdMongodb, user: any): Promise<boolean>;
    genContent(id: IdMongodb, lang: string): Promise<any>;
}
