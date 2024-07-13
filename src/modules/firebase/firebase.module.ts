import { LangRepository } from '@modules/shared/repositories/lang.repository';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { FirebaseTokenController } from './firebase.controller';
import { FirebaseTokenService } from './firebase.sevice';
import { FirebaseToken, FirebaseTokenSchemaFactory } from '../shared/entities/firebase-token.entity';
import { FirebaseTokenRepository } from './repositorires/curency.repository';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: FirebaseToken.name,
                useFactory: FirebaseTokenSchemaFactory,
                inject: [
                ],
                imports: [
                    MongooseModule.forFeature([
                    ]),
                ],
            },
        ]),
    ],
    controllers: [FirebaseTokenController],
    providers: [
        FirebaseTokenService,
        { provide: 'FirebaseTokenRepositoryInterface', useClass: FirebaseTokenRepository },
    ],
    exports: [FirebaseTokenService]
})
export class FirebaseTokenModule { }
