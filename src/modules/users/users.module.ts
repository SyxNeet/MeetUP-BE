import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { UsersRepository } from '@modules/shared/repositories/users.repository';
import { UserRolesModule } from '@modules/user-roles/user-roles.module';
import { FlashCard, FlashCardSchema } from '../flash-cards/entities/flash-card.entity';
import { Collection } from 'mongoose';
import { CollectionSchema } from '../collections/entities/collection.entity';
import { Permission, PermissionSchema } from '@modules/permissions/entities/permission.entity';
import { User, UserSchemaFactory } from '@modules/shared/entities/user.entity';

@Module({
	imports: [
		MongooseModule.forFeatureAsync([
			{
				name: User.name,
				useFactory: UserSchemaFactory,
				inject: [
					getModelToken(FlashCard.name),
					getModelToken(Collection.name), 
					getModelToken(Permission.name)

				],
				imports: [
					MongooseModule.forFeature([
						{ name: FlashCard.name, schema: FlashCardSchema },
						{ name: Collection.name, schema: CollectionSchema },
						{ name: Permission.name, schema: PermissionSchema },
					]),
				],
			},
		]),
		UserRolesModule,
	],
	controllers: [UsersController],
	providers: [
		UsersService,
		{ provide: 'UsersRepositoryInterface', useClass: UsersRepository },
	],
	exports: [UsersService],
})
export class UsersModule { }
