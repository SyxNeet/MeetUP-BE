import { Notication, NoticationSchemaFactory } from '@modules/shared/entities/notication.entity';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { NoticationController } from './notication.controller';
import { NoticationService } from './notication.service';
import { NoticationRepository } from './repositories/notication.repository';

@Module({
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: Notication.name,
				useFactory: NoticationSchemaFactory,
			},
		]),
	],
	controllers: [NoticationController],
	providers: [
		NoticationService,
		{ provide: 'NoticationRepositoryInterface', useClass: NoticationRepository },
	],
	exports: [NoticationService],
})
export class NoticationModule { }
