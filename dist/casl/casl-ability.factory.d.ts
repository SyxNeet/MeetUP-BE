import { User } from "@modules/users/entities/user.entity";
import { Action } from "@modules/shared/types/common.type";
import { Ability, InferSubjects } from '@casl/ability';
import { TourType } from "@modules/tour-type/entities/tour.type.entity";
import { Tour } from "@modules/tours/entities/tour.entity";
import { TravelType } from "@modules/travel-type/entities/travel.type.entity";
import { TourSchedule } from "@modules/tour-schedule/entities/tour.schedule.entity";
import { TourPrice } from "@modules/tour-prices/entities/tour.price.entity";
import { TourHighlight } from "@modules/tour-higlights/entities/tour.highlight.entity";
import { Vendor } from "@modules/vendor/entities/vendor.entity";
import { Lang } from "@modules/langs/entities/lang.entity";
import { TourReview } from "@modules/tour-reviews/entities/tour.review.entity";
import { FirebaseToken } from "@modules/firebase/entities/firebase-token.entity";
import { Order } from "@modules/orders/entities/order.entity";
type Subjects = InferSubjects<typeof TourType | typeof User | typeof Tour | typeof TravelType | typeof TourSchedule | typeof TourPrice | typeof TourHighlight | typeof Vendor | typeof Lang | typeof TourReview | typeof FirebaseToken | typeof Order> | 'all';
export type AppAbility = Ability<[Action, Subjects]>;
export declare class CaslAbilityFactory {
    createForUser(user: User): Ability<[Action, Subjects], import("@casl/ability").MongoQuery>;
}
export {};
