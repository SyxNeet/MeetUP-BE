import { MailerService } from '@nestjs-modules/mailer';
import { Inject, Injectable } from '@nestjs/common';
import { EmailTemplateRepositoryInterface } from './interfaces/email-template.interface';
import { ConfigService } from '@nestjs/config';

export interface Address {
    name: string;
    address: string;
}

export interface IPropSendMail {
    from: string;
    to: string | Address | Array<string | Address>;
    subject: string, message: string;
    cc?: string | Address | Array<string | Address>;
}


export interface IPropSendMailOrder {
    data: Record<string, any>;
    to: string | Address | Array<string | Address>;
    cc?: string | Address | Array<string | Address>;
    code: string
}

@Injectable()
export class EmailService {
    constructor(
        @Inject('EmailTemplateRepositoryInterface')
        private readonly main_repository: EmailTemplateRepositoryInterface,
        private readonly mailService: MailerService,
        private readonly configService: ConfigService,

    ) { }

    sendMail({
        from,
        to,
        subject,
        message,
        cc
    }: IPropSendMail) {

        this.mailService.sendMail({
            from: from,
            to: to,
            cc: cc,
            subject: subject,
            text: message,
        });
    }

    async sendMailOrder({
        to,
        cc,
        data,
        code
    }: IPropSendMailOrder) {
        try {
            const templateInfo = await this.main_repository.findOneByCondition({
                key: code
            })
            if (templateInfo) {
                const title = this.replateContent(data, templateInfo?.name)
                const content = this.replateContent(data, templateInfo?.content)
                this.mailService.sendMail({
                    from: this.configService.get("EMAIL_FROM"),
                    to: to,
                    cc: cc,
                    subject: title,
                    html : content,
                });
                return true;
            } else {
                return false;
            }
        } catch (error) {
            return false;
        }
    }

    replateContent(data : Record<string, string>, content: string) {
        let mesage = content;
        for (const property in data) {
            mesage = mesage.replaceAll(`{${property}}`, data[property])
        }
        return mesage;
    }
}
