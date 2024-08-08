"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mailer_1 = require("@nestjs-modules/mailer");
const email_service_1 = require("./email.service");
const email_controller_1 = require("./email.controller");
const rabbitmq_module_1 = require("../rabbitmq/rabbitmq.module");
const mongoose_1 = require("@nestjs/mongoose");
const email_template_entity_1 = require("../shared/entities/email-template.entity");
const email_template_repository_1 = require("./repositories/email-template.repository");
let EmailModule = class EmailModule {
};
exports.EmailModule = EmailModule;
exports.EmailModule = EmailModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mailer_1.MailerModule.forRootAsync({
                useFactory: (configService) => ({
                    transport: {
                        host: configService.get('EMAIL_HOST'),
                        auth: {
                            user: configService.get('EMAIL_USERNAME'),
                            pass: configService.get('EMAIL_PASSWORD'),
                        },
                    }
                }),
                inject: [config_1.ConfigService],
            }),
            mongoose_1.MongooseModule.forFeature([
                {
                    name: email_template_entity_1.EmailTemplate.name,
                    schema: email_template_entity_1.EmailTemplateSchema,
                },
            ]),
            rabbitmq_module_1.RabbitMqModule,
        ],
        controllers: [email_controller_1.EmailController],
        providers: [
            email_service_1.EmailService,
            { provide: 'EmailTemplateRepositoryInterface', useClass: email_template_repository_1.EmailTemplateRepository },
        ],
        exports: [email_service_1.EmailService]
    })
], EmailModule);
//# sourceMappingURL=email.module.js.map