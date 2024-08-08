import { Controller, Get, Param, Post, Res } from '@nestjs/common';
import { EmailService } from './email.service';
import { ApiTags } from '@nestjs/swagger';
import { RabbitMqService } from '@modules/rabbitmq/rabbitmq.service';
import { IdMongodb } from '@modules/shared/types/common.type';

const className = 'email';
@Controller(className)
@ApiTags(className)
export class EmailController {
    constructor(
        private readonly appService: EmailService,
        private readonly rabbitMqService: RabbitMqService
    ) {

    }

    @Get()
    sendMailer(@Res() response: any) {
        const message = `Forgot your password? If you didn't forget your password, please ignore this email!`;

        const mail = this.appService.sendMail({
            from: 'Meetup Travel <meetupltdmarketing@gmail.com>',
            to: 'tungchem1607@gmail.com',
            subject: `How to Send Emails with Nodemailer`,
            message
        });

        return response.status(200).json({
            message: 'success',
            mail,
        });
    }

    @Get(':id')
    async sendMailerOrder(
        @Param('id') id: IdMongodb
    ) {
        await this.rabbitMqService.addQueueExchanges("order", "order-mail", id)
    }
}
