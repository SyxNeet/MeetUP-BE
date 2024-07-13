import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppUserController } from './user.controller';
import { AppUserService } from './user.service';
import { User, UserSchemaFactory } from '@modules/shared/entities/user.entity';
import { UsersRepository } from './repositories/users.repository';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: User.name,
                useFactory: UserSchemaFactory,
            },
        ]),
        HttpModule,
    ],
    controllers: [AppUserController],
    providers: [
        AppUserService,
		{ provide: 'UsersRepositoryInterface', useClass: UsersRepository },
    ],
    exports: [AppUserService]
})
export class AppUserModule { }
