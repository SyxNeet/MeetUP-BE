"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CaslAbilityFactory = void 0;
const user_role_entity_1 = require("../modules/user-roles/entities/user-role.entity");
const common_1 = require("@nestjs/common");
const common_type_1 = require("../modules/shared/types/common.type");
const ability_1 = require("@casl/ability");
const tour_type_entity_1 = require("../modules/tour-type/entities/tour.type.entity");
const travel_type_entity_1 = require("../modules/travel-type/entities/travel.type.entity");
const vendor_entity_1 = require("../modules/vendor/entities/vendor.entity");
let CaslAbilityFactory = class CaslAbilityFactory {
    createForUser(user) {
        const { can, cannot, build } = new ability_1.AbilityBuilder(ability_1.Ability);
        if (([user_role_entity_1.USER_ROLE.SUPERADMIN, user_role_entity_1.USER_ROLE.ADMIN]).includes(user.role)) {
            can(common_type_1.Action.Manage, 'all');
        }
        else {
            can(common_type_1.Action.Read, 'all');
        }
        can(common_type_1.Action.Update, tour_type_entity_1.TourType, { author: user.id });
        can(common_type_1.Action.Update, travel_type_entity_1.TravelType, { author: user.id });
        can(common_type_1.Action.Update, vendor_entity_1.Vendor, { author: user.id });
        return build({
            detectSubjectType: (item) => item.constructor,
        });
    }
};
exports.CaslAbilityFactory = CaslAbilityFactory;
exports.CaslAbilityFactory = CaslAbilityFactory = __decorate([
    (0, common_1.Injectable)()
], CaslAbilityFactory);
//# sourceMappingURL=casl-ability.factory.js.map