import { LocationSchemaFactory } from '@modules/shared/entities/location.entity';
import { Wifi, WifiSchemaFactory } from '@modules/shared/entities/wifi.entity';
import { WifiRepository } from '@modules/shared/repositories/wifi.repository';
import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppWifiController } from './wifi.controller';
import { AppWifiService } from './wifi.service';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Wifi.name,
                useFactory: WifiSchemaFactory,
            },
        ]),
        HttpModule,
    ],
    controllers: [AppWifiController],
    providers: [
        AppWifiService,
        { provide: 'WifiRepositoryInterface', useClass: WifiRepository },
    ],
    exports: [AppWifiService]
})
export class AppWifiModule { }
