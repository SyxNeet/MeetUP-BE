import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MailerModule } from '@nestjs-modules/mailer';
import { EmailService } from './email.service';
import { EmailController } from './email.controller';
import { RabbitMqModule } from '@modules/rabbitmq/rabbitmq.module';
import { MongooseModule } from '@nestjs/mongoose';
import {
  EmailTemplate,
  EmailTemplateSchema,
} from '@modules/shared/entities/email-template.entity';
import { EmailTemplateRepository } from './repositories/email-template.repository';

@Module({
  imports: [
    MailerModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        transport: {
          host: configService.get<string>('EMAIL_HOST'),
          port: configService.get<number>('EMAIL_PORT') || 587,
          secure: configService.get<boolean>('EMAIL_SECURE') || false, // true for 465, false for other ports
          auth: {
            user: configService.get<string>('EMAIL_USERNAME'),
            pass: configService.get<string>('EMAIL_PASSWORD'),
          },
        },
      }),
      inject: [ConfigService],
    }),
    MongooseModule.forFeature([
      {
        name: EmailTemplate.name,
        schema: EmailTemplateSchema,
      },
    ]),
    RabbitMqModule,
  ],
  controllers: [EmailController],
  providers: [
    EmailService,
    {
      provide: 'EmailTemplateRepositoryInterface',
      useClass: EmailTemplateRepository,
    },
  ],
  exports: [EmailService],
})
export class EmailModule {}
