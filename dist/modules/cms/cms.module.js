"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CMSModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const gift_module_1 = require("./modules/gift/gift.module");
const wifi_module_1 = require("./modules/wifi/wifi.module");
const email_template_module_1 = require("./modules/email-template/email-template.module");
let CMSModule = class CMSModule {
};
exports.CMSModule = CMSModule;
exports.CMSModule = CMSModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            gift_module_1.GiftModule,
            wifi_module_1.WifiModule,
            email_template_module_1.EmailTemplateModule,
        ],
        controllers: [],
        providers: [],
        exports: []
    })
], CMSModule);
//# sourceMappingURL=cms.module.js.map