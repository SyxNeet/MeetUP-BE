import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppDefaultController } from './default.controller';
import { AppDefaultService } from './default.service';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            // {
            //     name: Tour.name,
            //     useFactory: TourSchemaFactory,
            // },
        ]),
        HttpModule,
    ],
    controllers: [AppDefaultController],
    providers: [
        AppDefaultService,

    ],
    exports: [AppDefaultService]
})
export class AppDefaultModule { }
