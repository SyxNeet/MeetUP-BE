import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GoogleMapController } from './google-map.controller';
import { GoogleMapService } from './google-map.service';
import { HttpModule } from '@nestjs/axios';

@Module({
    imports: [
        ConfigModule,
        HttpModule
    ],
    controllers: [GoogleMapController],
    providers: [
        GoogleMapService
    ],
    exports: [GoogleMapService]
})
export class GoogleMapModule { }
