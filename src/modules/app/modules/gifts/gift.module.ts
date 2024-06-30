import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Special, SpecialSchemaFactory } from '@modules/shared/entities/special.entity';
import { SpecialRepository } from '@modules/specials/repositories/special.repository';
import { CurencyModule } from '@modules/curency/curency.module';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: Special.name,
                useFactory: SpecialSchemaFactory,
            },
        ]),
    ],
    controllers: [
        // AppSpecialController
    ],
    providers: [
        // AppSpecialService,
        // { provide: 'SpecialRepositoryInterface', useClass: SpecialRepository },
    ],
    exports: [
        // AppSpecialService
    ]
})
export class AppGiftModule { }
