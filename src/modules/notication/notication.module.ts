import { Notication, NoticationSchemaFactory } from '@modules/shared/entities/notication.entity';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NoticationController } from './notication.controller';
import { NoticationService } from './notication.service';
import { NoticationRepository } from './repositories/notication.repository';
import { NoticationTemplate, NoticationTemplateSchemaFactory } from '@modules/shared/entities/notication-template.entity';
import { NoticationTemplateRepository } from '@modules/notication-template/repositories/notication-template.repository';
import { User, UserSchemaFactory } from '@modules/shared/entities/user.entity';
import { UsersRepository } from '@modules/shared/repositories/users.repository';

@Module({
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: Notication.name,
				useFactory: NoticationSchemaFactory,
			},
			{
				name: NoticationTemplate.name,
				useFactory: NoticationTemplateSchemaFactory,
			},
			{
				name: User.name,
				useFactory: UserSchemaFactory
			}
		]),
	],
	controllers: [NoticationController],
	providers: [
		NoticationService,
		{ provide: 'NoticationRepositoryInterface', useClass: NoticationRepository },
		{ provide: 'NoticationTemplateRepositoryInterface', useClass: NoticationTemplateRepository },
		{ provide: 'UsersRepositoryInterface', useClass: UsersRepository },

	],
	exports: [NoticationService],
})
export class NoticationModule { }
