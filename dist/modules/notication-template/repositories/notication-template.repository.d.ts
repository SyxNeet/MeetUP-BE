import { FilterQuery, Model } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { NoticationTemplate, NoticationTemplateDocument } from '@modules/shared/entities/notication-template.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { NoticationTemplateRepositoryInterface } from '../interfaces/notication-template.interface';
export declare class NoticationTemplateRepository extends BaseRepositoryAbstract<NoticationTemplateDocument> implements NoticationTemplateRepositoryInterface {
    private readonly user_model;
    constructor(user_model: Model<NoticationTemplateDocument>);
    findAllWithSubFields(condition: FilterQuery<NoticationTemplateDocument>, projection?: string, options?: any, populate?: string[] | any): Promise<FindAllResponse<NoticationTemplateDocument>>;
    getNoticationTemplateWithRole(user_id: string): Promise<NoticationTemplate>;
}
