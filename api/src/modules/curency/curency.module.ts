import { LangRepository } from '@modules/shared/repositories/lang.repository';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { CurencyController } from './curency.controller';
import { CurencyService } from './curency.service';
import { Curency, CurencySchemaFactory } from './entities/curency.entity';
import { CurencyRepository } from '@modules/shared/repositories/curency.repository';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Curency.name,
                useFactory: CurencySchemaFactory,
                inject: [
                ],
                imports: [
                    MongooseModule.forFeature([
                    ]),
                ],
            },
        ]),
    ],
    controllers: [CurencyController],
    providers: [
        CurencyService,
        { provide: 'CurencyRepositoryInterface', useClass: CurencyRepository },
    ],
    exports: [CurencyService]
})
export class CurencyModule { }
