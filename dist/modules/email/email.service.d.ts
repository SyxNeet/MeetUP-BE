import { MailerService } from '@nestjs-modules/mailer';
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
export declare class EmailService {
    private readonly mailService;
    constructor(mailService: MailerService);
    sendMail({ from, to, subject, message, cc }: IPropSendMail): void;
}
