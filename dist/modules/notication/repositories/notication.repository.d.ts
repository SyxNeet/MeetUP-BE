import { FilterQuery, Model } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { Notication, NoticationDocument } from '@modules/shared/entities/notication.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { NoticationRepositoryInterface } from '../interfaces/notication.interface';
export declare class NoticationRepository extends BaseRepositoryAbstract<NoticationDocument> implements NoticationRepositoryInterface {
    private readonly user_model;
    constructor(user_model: Model<NoticationDocument>);
    findAllWithSubFields(condition: FilterQuery<NoticationDocument>, projection?: string, options?: any, populate?: string[] | any): Promise<FindAllResponse<NoticationDocument>>;
    getNoticationWithRole(user_id: string): Promise<Notication>;
}
