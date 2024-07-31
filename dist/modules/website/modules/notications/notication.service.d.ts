import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { FirebaseTokenRepositoryInterface } from './interfaces/firebase-token.interface';
import { AppGetNoticationDto, AppReadNoticationDto } from './dto/req.notication.dto';
import { NoticationRepositoryInterface } from './interfaces/notication.interface';
import { Notication } from '@modules/shared/entities/notication.entity';
export declare class AppNoticationService {
    private readonly configService;
    private cacheService;
    private readonly main_repository;
    private readonly firebaseToken_repository;
    constructor(configService: ConfigService, cacheService: Cache, main_repository: NoticationRepositoryInterface, firebaseToken_repository: FirebaseTokenRepositoryInterface);
    addTokenNotication(token: string, user: any): Promise<{
        messager: string;
    }>;
    getNotication(query: AppGetNoticationDto, user: any): Promise<import("../../../shared/types/common.type").FindAllResponse<Notication>>;
    readNotication(body: AppReadNoticationDto, user: any): Promise<boolean>;
}
