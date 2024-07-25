import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateCurencyDto } from './dto/create-curency.dto';
import { UpdateCurencyDto } from './dto/update-curency.dto';
import { Curency } from './entities/curency.entity';
import { CurencyRepositoryInterface } from './interfaces/curency.interface';
import { Cache } from 'cache-manager';
import { ResCurencyItem } from './dto/res.curency.dto';
export declare class CurencyService extends BaseServiceAbstract<Curency> {
    private readonly main_repository;
    private caslAbilityFactory;
    private cacheService;
    constructor(main_repository: CurencyRepositoryInterface, caslAbilityFactory: CaslAbilityFactory, cacheService: Cache);
    getAll(): Promise<Curency[]>;
    serviceFilterAll(filter?: object, projection?: string, options?: object): Promise<{
        count: number;
        items: ResCurencyItem[];
    }>;
    createBy(idTour: IdMongodb, create_dto: CreateCurencyDto, user: any): Promise<Curency>;
    update_by(id: IdMongodb, update_dto: UpdateCurencyDto, user: any): Promise<Curency>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    findByLangAndTourId(idTour: IdMongodb): Promise<Curency[]>;
    serviceGetOne(slug: string): Promise<Curency>;
}
