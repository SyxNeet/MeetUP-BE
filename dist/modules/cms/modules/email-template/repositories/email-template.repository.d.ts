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
import { FilterQuery, Model } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { EmailTemplate, EmailTemplateDocument } from '@modules/shared/entities/email-template.entity';
import { BaseRepositoryAbstract } from '@modules/shared/repositories/base.abstract.repository';
import { EmailTemplateRepositoryInterface } from '../interfaces/email-template.interface';
export declare class EmailTemplateRepository extends BaseRepositoryAbstract<EmailTemplateDocument> implements EmailTemplateRepositoryInterface {
    private readonly user_model;
    constructor(user_model: Model<EmailTemplateDocument>);
    findAllWithSubFields(condition: FilterQuery<EmailTemplateDocument>, projection?: string, options?: any, populate?: string[] | any): Promise<FindAllResponse<EmailTemplateDocument>>;
    getEmailTemplateWithRole(user_id: string): Promise<EmailTemplate>;
}
