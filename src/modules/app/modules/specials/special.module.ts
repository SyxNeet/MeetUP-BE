import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AppSpecialService } from './special.service';
import { AppSpecialController } from './special.controller';
import { Special, SpecialSchemaFactory } from '@modules/shared/entities/special.entity';
import { SpecialRepository } from '@modules/specials/repositories/special.repository';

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
    controllers: [AppSpecialController],
    providers: [
        AppSpecialService,
        { provide: 'SpecialRepositoryInterface', useClass: SpecialRepository },
    ],
    exports: [AppSpecialService]
})
export class AppSpecialModule { }
