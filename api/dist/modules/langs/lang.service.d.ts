import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateLangDto } from './dto/create-lang.dto';
import { UpdateLangDto } from './dto/update-lang.dto';
import { Lang } from './entities/lang.entity';
import { LangRepositoryInterface } from './interfaces/lang.interface';
export declare class LangService extends BaseServiceAbstract<Lang> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: LangRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    getAll(): Promise<Lang[]>;
    createBy(idTour: IdMongodb, create_dto: CreateLangDto, user: any): Promise<Lang>;
    update_by(id: IdMongodb, update_dto: UpdateLangDto, user: any): Promise<Lang>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    findByLangAndTourId(idTour: IdMongodb): Promise<Lang[]>;
}
