import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CreateTourReviewDto } from './dto/create-tour-review.dto';
import { UpdateTourReviewDto } from './dto/update-tour-review.dto';
import { TourReview } from './entities/tour.review.entity';
import { TourReviewRepositoryInterface } from './interfaces/tour-review.interface';
export declare class ToursReviewService extends BaseServiceAbstract<TourReview> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TourReviewRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    createAuth(create_dto: CreateTourReviewDto, user: any): Promise<TourReview>;
    update_by(id: IdMongodb, update_dto: UpdateTourReviewDto, user: any): Promise<TourReview>;
    delete(id: IdMongodb, user: any): Promise<boolean>;
    permanentlyDelete(id: IdMongodb, user: any): Promise<boolean>;
    findOverviewByTourId(id: IdMongodb, options: any): Promise<import("@modules/shared/types/common.type").FindAllResponse<TourReview>>;
}
