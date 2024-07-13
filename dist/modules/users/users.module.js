"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersModule = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("./users.service");
const users_controller_1 = require("./users.controller");
const mongoose_1 = require("@nestjs/mongoose");
const users_repository_1 = require("../shared/repositories/users.repository");
const user_roles_module_1 = require("../user-roles/user-roles.module");
const flash_card_entity_1 = require("../flash-cards/entities/flash-card.entity");
const mongoose_2 = require("mongoose");
const collection_entity_1 = require("../collections/entities/collection.entity");
const permission_entity_1 = require("../permissions/entities/permission.entity");
const user_entity_1 = require("../shared/entities/user.entity");
let UsersModule = class UsersModule {
};
exports.UsersModule = UsersModule;
exports.UsersModule = UsersModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: user_entity_1.User.name,
                    useFactory: user_entity_1.UserSchemaFactory,
                    inject: [
                        (0, mongoose_1.getModelToken)(flash_card_entity_1.FlashCard.name),
                        (0, mongoose_1.getModelToken)(mongoose_2.Collection.name),
                        (0, mongoose_1.getModelToken)(permission_entity_1.Permission.name)
                    ],
                    imports: [
                        mongoose_1.MongooseModule.forFeature([
                            { name: flash_card_entity_1.FlashCard.name, schema: flash_card_entity_1.FlashCardSchema },
                            { name: mongoose_2.Collection.name, schema: collection_entity_1.CollectionSchema },
                            { name: permission_entity_1.Permission.name, schema: permission_entity_1.PermissionSchema },
                        ]),
                    ],
                },
            ]),
            user_roles_module_1.UserRolesModule,
        ],
        controllers: [users_controller_1.UsersController],
        providers: [
            users_service_1.UsersService,
            { provide: 'UsersRepositoryInterface', useClass: users_repository_1.UsersRepository },
        ],
        exports: [users_service_1.UsersService],
    })
], UsersModule);
//# sourceMappingURL=users.module.js.map