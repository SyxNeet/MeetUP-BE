import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppNoticationController } from './notication.controller';
import { AppNoticationService } from './notication.service';
import { FirebaseToken, FirebaseTokenSchemaFactory } from '@modules/shared/entities/firebase-token.entity';
import { TourSchemaFactory } from '@modules/shared/entities/tour.entity';
import { FirebaseTokenRepository } from './repositories/firebase-token.repository';
import { Notication, NoticationSchema, NoticationSchemaFactory } from '@modules/shared/entities/notication.entity';
import { NoticationRepository } from './repositories/notication.repository';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: FirebaseToken.name,
                useFactory: FirebaseTokenSchemaFactory,
            },
            {
                name: Notication.name,
                useFactory: NoticationSchemaFactory,
            },
        ]),
        HttpModule,
    ],
    controllers: [AppNoticationController],
    providers: [
        AppNoticationService,
        { provide: 'FirebaseTokenRepositoryInterface', useClass: FirebaseTokenRepository },
        { provide: 'NoticationRepositoryInterface', useClass: NoticationRepository },
    ],
    exports: [AppNoticationService]
})
export class AppNoticationModule { }
