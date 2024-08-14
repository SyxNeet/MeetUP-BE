import { NoticationTemplate, NoticationTemplateSchemaFactory } from '@modules/shared/entities/notication-template.entity';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NoticationTemplateController } from './notication-template.controller';
import { NoticationTemplateService } from './notication-template.service';
import { NoticationTemplateRepository } from './repositories/notication-template.repository';
import { RabbitMqModule } from '@modules/rabbitmq/rabbitmq.module';

@Module({
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: NoticationTemplate.name,
				useFactory: NoticationTemplateSchemaFactory,
			},
		]),
		RabbitMqModule
	],
	controllers: [NoticationTemplateController],
	providers: [
		NoticationTemplateService,
		{ provide: 'NoticationTemplateRepositoryInterface', useClass: NoticationTemplateRepository },
	],
	exports: [NoticationTemplateService],
})
export class NoticationTemplateModule { }
