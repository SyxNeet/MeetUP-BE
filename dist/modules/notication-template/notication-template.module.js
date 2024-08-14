"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoticationTemplateModule = void 0;
const notication_template_entity_1 = require("../shared/entities/notication-template.entity");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const notication_template_controller_1 = require("./notication-template.controller");
const notication_template_service_1 = require("./notication-template.service");
const notication_template_repository_1 = require("./repositories/notication-template.repository");
const rabbitmq_module_1 = require("../rabbitmq/rabbitmq.module");
let NoticationTemplateModule = class NoticationTemplateModule {
};
exports.NoticationTemplateModule = NoticationTemplateModule;
exports.NoticationTemplateModule = NoticationTemplateModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: notication_template_entity_1.NoticationTemplate.name,
                    useFactory: notication_template_entity_1.NoticationTemplateSchemaFactory,
                },
            ]),
            rabbitmq_module_1.RabbitMqModule
        ],
        controllers: [notication_template_controller_1.NoticationTemplateController],
        providers: [
            notication_template_service_1.NoticationTemplateService,
            { provide: 'NoticationTemplateRepositoryInterface', useClass: notication_template_repository_1.NoticationTemplateRepository },
        ],
        exports: [notication_template_service_1.NoticationTemplateService],
    })
], NoticationTemplateModule);
//# sourceMappingURL=notication-template.module.js.map