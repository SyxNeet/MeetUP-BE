import { HydratedDocument } from 'mongoose';
import { BaseEntity } from '../base/base.entity';
import { EStatus } from '../enums/status.enum';
export type EmailTemplateDocument = HydratedDocument<EmailTemplate>;
export declare class EmailTemplate extends BaseEntity {
    name: string;
    key: string;
    content: string;
    is_status: EStatus;
}
export declare const EmailTemplateSchema: import("mongoose").Schema<EmailTemplate, import("mongoose").Model<EmailTemplate, any, any, any, import("mongoose").Document<unknown, any, EmailTemplate> & EmailTemplate & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, EmailTemplate, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<EmailTemplate>> & import("mongoose").FlatRecord<EmailTemplate> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
export declare const EmailTemplateSchemaFactory: () => import("mongoose").Schema<EmailTemplate, import("mongoose").Model<EmailTemplate, any, any, any, import("mongoose").Document<unknown, any, EmailTemplate> & EmailTemplate & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, EmailTemplate, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<EmailTemplate>> & import("mongoose").FlatRecord<EmailTemplate> & Required<{
    _id: import("../types/common.type").IdMongodb;
}> & {
    __v: number;
}>;
