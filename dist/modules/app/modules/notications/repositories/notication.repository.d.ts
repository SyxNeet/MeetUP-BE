import { NoticationDocument } from '@modules/shared/entities/notication.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { Model } from 'mongoose';
import { NoticationRepositoryInterface } from '../interfaces/notication.interface';
export declare class NoticationRepository extends BaseRepositoryAbstract<NoticationDocument> implements NoticationRepositoryInterface {
    private readonly main_model;
    constructor(main_model: Model<NoticationDocument>);
}
