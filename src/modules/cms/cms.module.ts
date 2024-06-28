import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GiftModule } from './modules/gift/gift.module';

@Module({
    imports: [
        ConfigModule,
        GiftModule,
    ],
    controllers: [],
    providers: [
    ],
    exports: []
})
export class CMSModule { }
