import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Cache } from '@nestjs/cache-manager';
import { ConfigService } from '@nestjs/config';
import { Notication } from '../shared/entities/notication.entity';
import { CreateNoticationDto } from './dto/create-notication.dto';
import { CMSGetNoticationDto } from './dto/req.notication.dto';
import { NoticationRepositoryInterface } from './interfaces/notication.interface';
import { NoticationTemplateRepositoryInterface } from '@modules/notication-template/interfaces/notication-template.interface';
import { UsersRepositoryInterface } from '@modules/users/interfaces/users.interface';
export declare class NoticationService extends BaseServiceAbstract<Notication> {
    private readonly main_repository;
    private readonly templateRepository;
    private readonly usersRepository;
    private readonly configService;
    private cacheService;
    constructor(main_repository: NoticationRepositoryInterface, templateRepository: NoticationTemplateRepositoryInterface, usersRepository: UsersRepositoryInterface, configService: ConfigService, cacheService: Cache);
    getAll(query: CMSGetNoticationDto, user: any): Promise<{
        count: number;
        items: any[];
    }>;
    createModify(create_dto: CreateNoticationDto, user: any): Promise<Notication>;
    update(id: IdMongodb, update_dto: any): Promise<any>;
    findOne(id: IdMongodb): Promise<any>;
    serviceDelteNotication(id: IdMongodb, user: any): Promise<{
        status: boolean;
        messager: string;
    }>;
    serviceCheckNotication(id: IdMongodb, user: any): Promise<boolean>;
    genContent(id: IdMongodb, lang: string): Promise<any>;
    handleEmailNewOrder(msg: any): Promise<boolean>;
}
