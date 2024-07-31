import { BookmarkModule } from '@modules/bookmark/bookmark.module';
import { CurencyModule } from '@modules/curency/curency.module';
import { LangModule } from '@modules/langs/lang.module';
import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { WebService } from './web.service';
import { WebTourModule } from './modules/tours/tour.module';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([]),
        HttpModule,
        CurencyModule,
        LangModule,
        BookmarkModule,

        WebTourModule,
    ],
    controllers: [],
    providers: [
        WebService
    ],
    exports: [WebService]
})
export class WebClientModule { }
