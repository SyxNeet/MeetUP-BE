import { EmailService } from './email.service';
export declare class EmailController {
    private readonly appService;
    constructor(appService: EmailService);
    sendMailer(response: any): any;
}
