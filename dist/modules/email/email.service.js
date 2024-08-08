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
exports.EmailService = void 0;
const mailer_1 = require("@nestjs-modules/mailer");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let EmailService = class EmailService {
    constructor(main_repository, mailService, configService) {
        this.main_repository = main_repository;
        this.mailService = mailService;
        this.configService = configService;
    }
    sendMail({ from, to, subject, message, cc }) {
        this.mailService.sendMail({
            from: from,
            to: to,
            cc: cc,
            subject: subject,
            text: message,
        });
    }
    async sendMailOrder({ to, cc, data, code }) {
        try {
            const templateInfo = await this.main_repository.findOneByCondition({
                key: code
            });
            if (templateInfo) {
                const title = this.replateContent(data, templateInfo?.name);
                const content = this.replateContent(data, templateInfo?.content);
                this.mailService.sendMail({
                    from: this.configService.get("EMAIL_FROM"),
                    to: to,
                    cc: cc,
                    subject: title,
                    html: content,
                });
                return true;
            }
            else {
                return false;
            }
        }
        catch (error) {
            return false;
        }
    }
    replateContent(data, content) {
        let mesage = content;
        for (const property in data) {
            mesage = mesage.replaceAll(`{${property}}`, data[property]);
        }
        return mesage;
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('EmailTemplateRepositoryInterface')),
    __metadata("design:paramtypes", [Object, mailer_1.MailerService,
        config_1.ConfigService])
], EmailService);
//# sourceMappingURL=email.service.js.map