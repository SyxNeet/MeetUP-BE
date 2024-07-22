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
/// <reference types="mongoose" />
/// <reference types="mongoose/types/inferschematype" />
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { UsersRepositoryInterface } from './interfaces/users.interface';
import { AppWalletService } from '../wallets/wallet.service';
export declare class AppUserService {
    private readonly configService;
    private cacheService;
    private readonly users_repository;
    private readonly walletService;
    constructor(configService: ConfigService, cacheService: Cache, users_repository: UsersRepositoryInterface, walletService: AppWalletService);
    updateFirstDeal(user: any): Promise<{
        messager: string;
    }>;
    deleteAccount(user: any): Promise<{
        messager: string;
    }>;
    getPay(user: any): Promise<({
        id: string | import("mongoose").Schema.Types.ObjectId;
        title: string;
        vpc_Card: string;
    } | {
        id: string;
        title: string;
    })[]>;
}
