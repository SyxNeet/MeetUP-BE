import { EmailTemplate, EmailTemplateSchemaFactory } from '@modules/shared/entities/email-template.entity';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EmailTemplateController } from './email-template.controller';
import { EmailTemplateService } from './email-template.service';
import { EmailTemplateRepository } from './repositories/email-template.repository';

@Module({
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: EmailTemplate.name,
				useFactory: EmailTemplateSchemaFactory,
			},
		]),
	],
	controllers: [EmailTemplateController],
	providers: [
		EmailTemplateService,
		{ provide: 'EmailTemplateRepositoryInterface', useClass: EmailTemplateRepository },
	],
	exports: [EmailTemplateService],
})
export class EmailTemplateModule { }
