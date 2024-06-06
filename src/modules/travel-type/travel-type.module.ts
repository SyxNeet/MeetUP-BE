import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TravelType, TravelTypeSchemaFactory } from './entities/travel.type.entity';
import { TravelTypeService } from './travel-type.service';
import { TravelTypeController } from './travel-type.controller';
import { TravelTypeRepository } from '@modules/shared/repositories/travel-type.repository';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: TravelType.name,
                useFactory: TravelTypeSchemaFactory,
            },
        ]),
    ],
    controllers: [TravelTypeController],
    providers: [
        TravelTypeService,
        { provide: 'TravelTypeRepositoryInterface', useClass: TravelTypeRepository },
    ],
    exports: [TravelTypeService]
})
export class TravelTypeModule { }
