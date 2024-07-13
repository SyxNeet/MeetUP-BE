import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FirebaseToken, FirebaseTokenDocument } from '../../shared/entities/firebase-token.entity';
import { FirebaseTokenRepositoryInterface } from '../interfaces/firebase-token.interface';

@Injectable()
export class FirebaseTokenRepository
    extends BaseRepositoryAbstract<FirebaseTokenDocument>
    implements FirebaseTokenRepositoryInterface {
    constructor(
        @InjectModel(FirebaseToken.name)
        private readonly main_model: Model<FirebaseTokenDocument>,
    ) {
        super(main_model);
    }
}
