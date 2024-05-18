import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Lang, LangSchemaFactory } from './entities/lang.entity';
import { LangController } from './lang.controller';
import { LangService } from './lang.service';
import { LangRepository } from '@modules/shared/repositories/lang.repository';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Lang.name,
                useFactory: LangSchemaFactory,
                inject: [
                ],
                imports: [
                    MongooseModule.forFeature([
                    ]),
                ],
            },
        ]),
    ],
    controllers: [LangController],
    providers: [
        LangService,
        { provide: 'LangRepositoryInterface', useClass: LangRepository },
    ],
    exports: [LangService]
})
export class LangModule { }
