import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserRole, UserRoleSchema } from './entities/user-role.entity';
import { UserRolesService } from './user-roles.service';
import { UserRolesRepository } from '@modules/shared/repositories/user-roles.repository';

@Module({
	imports: [
		MongooseModule.forFeature([
			{ name: UserRole.name, schema: UserRoleSchema },
		]),
	],
	controllers: [],
	providers: [
		UserRolesService,
		{
			provide: 'UserRolesRepositoryInterface',
			useClass: UserRolesRepository,
		},
	],
	exports: [UserRolesService],
})
export class UserRolesModule { }
