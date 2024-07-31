import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GiftModule } from './modules/gift/gift.module';
import { WifiModule } from './modules/wifi/wifi.module';

@Module({
    imports: [
        ConfigModule,
        GiftModule,
        WifiModule,
    ],
    controllers: [],
    providers: [
    ],
    exports: []
})
export class CMSModule { }
