import { USER_ROLE } from "@modules/user-roles/entities/user-role.entity";
import { User } from "@modules/users/entities/user.entity";
import { Injectable } from "@nestjs/common";
import { Action } from "src/types/common.type";
import { AbilityBuilder, createMongoAbility, AbilityClass, Ability, InferSubjects, ExtractSubjectType } from '@casl/ability';
import { TourType } from "@modules/tour-type/entities/tour.type.entity";

type Subjects = InferSubjects<typeof TourType | typeof User> | 'all';

export type AppAbility = Ability<[Action, Subjects]>;

@Injectable()
export class CaslAbilityFactory {
    createForUser(user: User) {
        const { can, cannot, build } = new AbilityBuilder<
            Ability<[Action, Subjects]>
        >(Ability as AbilityClass<AppAbility>);

        if (([USER_ROLE.SUPERADMIN, USER_ROLE.ADMIN] as string[]).includes(user.role.name)) {
            can(Action.Manage, 'all'); // read-write access to everything
        // } else if (user.role.name == USER_ROLE.VENDOR) {

        } else {
            can(Action.Read, 'all'); // read-only access to everything
        }
        
        can(Action.Update, TourType, { author: user.id });
        // can(Action.Update, TourType, { author: user.id });
        // cannot(Action.Delete, Article, { isPublished: true });

        return build({
            // Read https://casl.js.org/v6/en/guide/subject-type-detection#use-classes-as-subject-types for details
            detectSubjectType: (item) =>
                item.constructor as ExtractSubjectType<Subjects>,
        });
    }
}