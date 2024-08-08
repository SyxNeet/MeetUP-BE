import { EmailService } from './email.service';
import { RabbitMqService } from '@modules/rabbitmq/rabbitmq.service';
import { IdMongodb } from '@modules/shared/types/common.type';
export declare class EmailController {
    private readonly appService;
    private readonly rabbitMqService;
    constructor(appService: EmailService, rabbitMqService: RabbitMqService);
    sendMailer(response: any): any;
    sendMailerOrder(id: IdMongodb): Promise<void>;
}
