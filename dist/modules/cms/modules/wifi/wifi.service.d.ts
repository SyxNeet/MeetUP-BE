import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Cache } from '@nestjs/cache-manager';
import { ConfigService } from '@nestjs/config';
import { Wifi } from '../../../shared/entities/wifi.entity';
import { CreateWifiDto } from './dto/create-wifi.dto';
import { SearchWifiDto } from './dto/req.wifi.dto';
import { WifiRepositoryInterface } from './interfaces/wifi.interface';
export declare class WifiService extends BaseServiceAbstract<Wifi> {
    private readonly main_repository;
    private readonly configService;
    private cacheService;
    constructor(main_repository: WifiRepositoryInterface, configService: ConfigService, cacheService: Cache);
    getAll(query: SearchWifiDto, user: any): Promise<import("@modules/shared/types/common.type").FindAllResponse<Wifi>>;
    createModify(create_dto: CreateWifiDto, user: any): Promise<Wifi>;
    update(id: IdMongodb, update_dto: any): Promise<Wifi>;
    findOne(id: IdMongodb): Promise<Wifi>;
    remove(id: IdMongodb): Promise<boolean>;
}
