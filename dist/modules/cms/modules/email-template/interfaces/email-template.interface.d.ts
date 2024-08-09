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
import { BaseRepositoryInterface } from '@modules/shared/base/base.interface.repository';
import { FilterQuery } from 'mongoose';
import { FindAllResponse } from '@modules/shared/types/common.type';
import { EmailTemplate, EmailTemplateDocument } from '@modules/shared/entities/email-template.entity';
export interface EmailTemplateRepositoryInterface extends BaseRepositoryInterface<EmailTemplate> {
    findAllWithSubFields(condition: FilterQuery<EmailTemplateDocument>, projection?: string, options?: any, populate?: string[] | any): Promise<FindAllResponse<EmailTemplate>>;
    getEmailTemplateWithRole(user_id: string): Promise<EmailTemplate>;
}
