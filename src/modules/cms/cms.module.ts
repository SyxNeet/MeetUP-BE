import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GiftModule } from './modules/gift/gift.module';
import { WifiModule } from './modules/wifi/wifi.module';
import { EmailTemplateModule } from './modules/email-template/email-template.module';

@Module({
    imports: [
        ConfigModule,
        GiftModule,
        WifiModule,
        EmailTemplateModule,
    ],
    controllers: [],
    providers: [
    ],
    exports: []
})
export class CMSModule { }
