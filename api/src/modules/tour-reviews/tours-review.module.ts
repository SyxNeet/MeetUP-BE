import { TourReviewRepository } from '@modules/shared/repositories/tour-review.repository';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TourReview, TourReviewSchemaFactory } from './entities/tour.review.entity';
import { ToursReviewService } from './tours-review.service';
import { ToursReviewController } from './tours-review.controller';

@Module({
    imports: [
        ConfigModule,
        MongooseModule.forFeatureAsync([
            {
                name: TourReview.name,
                useFactory: TourReviewSchemaFactory,
            },
        ]),
    ],
    controllers: [ToursReviewController],
    providers: [
        ToursReviewService,
        { provide: 'TourReviewRepositoryInterface', useClass: TourReviewRepository },

    ],
    exports: [ToursReviewService]
})
export class TourReviewModule { }
