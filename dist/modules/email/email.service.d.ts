import { MailerService } from '@nestjs-modules/mailer';
import { EmailTemplateRepositoryInterface } from './interfaces/email-template.interface';
import { ConfigService } from '@nestjs/config';
export interface Address {
    name: string;
    address: string;
}
export interface IPropSendMail {
    from: string;
    to: string | Address | Array<string | Address>;
    subject: string;
    message: string;
    cc?: string | Address | Array<string | Address>;
}
export interface IPropSendMailOrder {
    data: Record<string, any>;
    to: string | Address | Array<string | Address>;
    cc?: string | Address | Array<string | Address>;
    code: string;
}
export declare class EmailService {
    private readonly main_repository;
    private readonly mailService;
    private readonly configService;
    constructor(main_repository: EmailTemplateRepositoryInterface, mailService: MailerService, configService: ConfigService);
    sendMail({ from, to, subject, message, cc }: IPropSendMail): void;
    sendMailOrder({ to, cc, data, code }: IPropSendMailOrder): Promise<boolean>;
    replateContent(data: Record<string, string>, content: string): string;
}
