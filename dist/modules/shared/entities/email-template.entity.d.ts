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
import { HydratedDocument } from 'mongoose';
import { BaseEntity } from '../base/base.entity';
import { EStatus } from '../enums/status.enum';
export type EmailTemplateDocument = HydratedDocument<EmailTemplate>;
export declare class EmailTemplate extends BaseEntity {
    name: String;
    key: String;
    content: String;
    is_status: EStatus;
}
export declare const EmailTemplateSchema: import("mongoose").Schema<EmailTemplate, import("mongoose").Model<EmailTemplate, any, any, any, import("mongoose").Document<unknown, any, EmailTemplate> & EmailTemplate & Required<{
    _id: import("../types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, EmailTemplate, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<EmailTemplate>> & import("mongoose").FlatRecord<EmailTemplate> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
export declare const EmailTemplateSchemaFactory: () => import("mongoose").Schema<EmailTemplate, import("mongoose").Model<EmailTemplate, any, any, any, import("mongoose").Document<unknown, any, EmailTemplate> & EmailTemplate & Required<{
    _id: import("../types/common.type").IdMongodb;
}>, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, EmailTemplate, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<EmailTemplate>> & import("mongoose").FlatRecord<EmailTemplate> & Required<{
    _id: import("../types/common.type").IdMongodb;
}>>;
