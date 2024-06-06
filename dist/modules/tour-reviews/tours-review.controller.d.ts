import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursReviewService } from './tours-review.service';
import { TourReview } from './entities/tour.review.entity';
import { CreateTourReviewDto } from './dto/create-tour-review.dto';
export declare class ToursReviewController {
    private readonly mainService;
    constructor(mainService: ToursReviewService);
    findAll(offset: number, limit: number, query: any, req: any): Promise<any>;
    GetById(id: IdMongodb): Promise<any>;
    create(body: CreateTourReviewDto, req: any): Promise<TourReview>;
    update(id: string, body: CreateTourReviewDto, req: any): Promise<TourReview>;
    delete(id: string, req: any): Promise<boolean>;
    permanentlyDelete(id: string, req: any): Promise<boolean>;
}
