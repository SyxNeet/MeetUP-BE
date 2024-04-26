import { User } from "@modules/users/entities/user.entity";
import { Action } from "src/types/common.type";
import { Ability, InferSubjects } from '@casl/ability';
import { TourType } from "@modules/tour-type/entities/tour.type.entity";
type Subjects = InferSubjects<typeof TourType | typeof User> | 'all';
export type AppAbility = Ability<[Action, Subjects]>;
export declare class CaslAbilityFactory {
    createForUser(user: User): Ability<[Action, Subjects], import("@casl/ability").MongoQuery>;
}
export {};
