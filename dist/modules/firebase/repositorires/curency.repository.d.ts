import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { FirebaseTokenDocument } from '../../shared/entities/firebase-token.entity';
import { FirebaseTokenRepositoryInterface } from '../interfaces/firebase-token.interface';
export declare class FirebaseTokenRepository extends BaseRepositoryAbstract<FirebaseTokenDocument> implements FirebaseTokenRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<FirebaseTokenDocument>);
}
