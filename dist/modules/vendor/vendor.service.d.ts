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
import { CreateVendorDto } from './dto/create-tour-type.dto';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { IdMongodb } from '@modules/shared/types/common.type';
import { UpdateVendorDto } from './dto/update-tour-type.dto';
import { Vendor } from './entities/vendor.entity';
import { VendorRepositoryInterface } from './interfaces/vendor.interface';
import { VendorListDto } from './dto/vendor-list.dto';
import { Model } from 'mongoose';
import { ConfigService } from '@nestjs/config';
import { ResVendorDto } from './dto/res.vendor.dto';
export declare class VendorService extends BaseServiceAbstract<Vendor> {
    private readonly main_repository;
    private caslAbilityFactory;
    private readonly configService;
    protected vendorModel: Model<Vendor>;
    constructor(main_repository: VendorRepositoryInterface, caslAbilityFactory: CaslAbilityFactory, configService: ConfigService, vendorModel: Model<Vendor>);
    findAll(filter: any, projection?: string, options?: object): Promise<{
        count: any;
        items: any;
    }>;
    findAllVendor(query: VendorListDto): Promise<{
        count: number;
        items: any[];
    }>;
    findOneById(id: IdMongodb): Promise<ResVendorDto>;
    create(create_dto: CreateVendorDto): Promise<Vendor>;
    update_by(id: IdMongodb, update_dto: UpdateVendorDto, user: any): Promise<Vendor>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    genContent(id: IdMongodb, lang: string): Promise<ResVendorDto>;
}
