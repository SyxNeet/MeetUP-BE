"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const email_service_1 = require("./email.service");
const swagger_1 = require("@nestjs/swagger");
const rabbitmq_service_1 = require("../rabbitmq/rabbitmq.service");
const className = 'email';
let EmailController = class EmailController {
    constructor(appService, rabbitMqService) {
        this.appService = appService;
        this.rabbitMqService = rabbitMqService;
    }
    sendMailer(response) {
        const message = `Forgot your password? If you didn't forget your password, please ignore this email!`;
        const mail = this.appService.sendMail({
            from: 'Meetup Travel <meetupltdmarketing@gmail.com>',
            to: 'tungchem1607@gmail.com',
            subject: `How to Send Emails with Nodemailer`,
            message
        });
        return response.status(200).json({
            message: 'success',
            mail,
        });
    }
    async sendMailerOrder(id) {
        await this.rabbitMqService.addQueueExchanges("order", "order-mail", id);
    }
};
exports.EmailController = EmailController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], EmailController.prototype, "sendMailer", null);
__decorate([
    (0, common_1.Get)(':id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], EmailController.prototype, "sendMailerOrder", null);
exports.EmailController = EmailController = __decorate([
    (0, common_1.Controller)(className),
    (0, swagger_1.ApiTags)(className),
    __metadata("design:paramtypes", [email_service_1.EmailService,
        rabbitmq_service_1.RabbitMqService])
], EmailController);
//# sourceMappingURL=email.controller.js.map