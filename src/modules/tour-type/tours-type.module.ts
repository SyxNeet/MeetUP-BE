import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TourType, TourTypeSchemaFactory } from './entities/tour.type.entity';
import { ToursTypeService } from './tours-type.service';
import { ToursTypeController } from './tours-type.controller';
import { TourTypeRepository } from '@modules/shared/repositories/tour-type.repository';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: TourType.name,
                useFactory: TourTypeSchemaFactory,
            },
        ]),
    ],
    controllers: [ToursTypeController],
    providers: [
        ToursTypeService,
        { provide: 'TourTypeRepositoryInterface', useClass: TourTypeRepository },

    ],
    exports: [ToursTypeService]
})
export class TourTypeModule { }
