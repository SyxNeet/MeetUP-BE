"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoticationModule = void 0;
const notication_entity_1 = require("../shared/entities/notication.entity");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const notication_controller_1 = require("./notication.controller");
const notication_service_1 = require("./notication.service");
const notication_repository_1 = require("./repositories/notication.repository");
let NoticationModule = class NoticationModule {
};
exports.NoticationModule = NoticationModule;
exports.NoticationModule = NoticationModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: notication_entity_1.Notication.name,
                    useFactory: notication_entity_1.NoticationSchemaFactory,
                },
            ]),
        ],
        controllers: [notication_controller_1.NoticationController],
        providers: [
            notication_service_1.NoticationService,
            { provide: 'NoticationRepositoryInterface', useClass: notication_repository_1.NoticationRepository },
        ],
        exports: [notication_service_1.NoticationService],
    })
], NoticationModule);
//# sourceMappingURL=notication.module.js.map