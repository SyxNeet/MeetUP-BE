import { USER_ROLE } from "@modules/user-roles/entities/user-role.entity";
import { User } from "@modules/users/entities/user.entity";
import { Injectable } from "@nestjs/common";
import { Action } from "@modules/shared/types/common.type";
import { AbilityBuilder, createMongoAbility, AbilityClass, Ability, InferSubjects, ExtractSubjectType } from '@casl/ability';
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

type Subjects = InferSubjects<
    typeof TourType |
    typeof User |
    typeof Tour |
    typeof TravelType |
    typeof TourSchedule |
    typeof TourPrice |
    typeof TourHighlight |
    typeof Vendor |
    typeof Lang |
    typeof TourReview |
    typeof FirebaseToken |
    typeof Order
> | 'all';

export type AppAbility = Ability<[Action, Subjects]>;

@Injectable()
export class CaslAbilityFactory {
    createForUser(user: User) {
        const { can, cannot, build } = new AbilityBuilder<
            Ability<[Action, Subjects]>
        >(Ability as AbilityClass<AppAbility>);

        if (([USER_ROLE.SUPERADMIN, USER_ROLE.ADMIN]).includes(user.role as any)) {
            can(Action.Manage, 'all'); // read-write access to everything
            // } else if (user.role.name == USER_ROLE.VENDOR) {

        } else {
            can(Action.Read, 'all'); // read-only access to everything
        }

        can(Action.Update, TourType, { author: user.id });
        can(Action.Update, TravelType, { author: user.id });
        can(Action.Update, Vendor, { author: user.id });
        // can(Action.Update, TourSchedule, { author: user.id });
        // can(Action.Update, TourType, { author: user.id });
        // cannot(Action.Delete, Article, { isPublished: true });

        return build({
            // Read https://casl.js.org/v6/en/guide/subject-type-detection#use-classes-as-subject-types for details
            detectSubjectType: (item) =>
                item.constructor as ExtractSubjectType<Subjects>,
        });
    }
}