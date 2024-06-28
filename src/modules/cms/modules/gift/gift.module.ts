import { Gift, GiftSchema, GiftSchemaFactory } from '@modules/shared/entities/gift.entity';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Gift.name,
                useFactory: GiftSchemaFactory,
            },
        ]),
    ],
    controllers: [],
    providers: [
    ],
    exports: []
})
export class GiftModule { }
