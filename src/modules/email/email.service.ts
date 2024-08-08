import { MailerService } from '@nestjs-modules/mailer';
import { Injectable } from '@nestjs/common';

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


@Injectable()
export class EmailService {
    constructor(private readonly mailService: MailerService) { }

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
}
