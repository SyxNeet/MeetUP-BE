import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateFirebaseTokenDto } from './dto/create-firebase.dto';
import { UpdateFirebaseTokenDto } from './dto/update-firebase.dto';
import { FirebaseTokenRepositoryInterface } from './interfaces/firebase-token.interface';
import { FirebaseToken } from '../shared/entities/firebase-token.entity';
export declare class FirebaseTokenService extends BaseServiceAbstract<FirebaseToken> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: FirebaseTokenRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    getAll(): Promise<FirebaseToken[]>;
    createBy(idTour: IdMongodb, create_dto: CreateFirebaseTokenDto, user: any): Promise<FirebaseToken>;
    update_by(id: IdMongodb, update_dto: UpdateFirebaseTokenDto, user: any): Promise<FirebaseToken>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    findByLangAndTourId(idTour: IdMongodb): Promise<FirebaseToken[]>;
}
