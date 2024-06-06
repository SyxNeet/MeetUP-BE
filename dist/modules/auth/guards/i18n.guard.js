"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.I18nGuard = void 0;
const common_1 = require("@nestjs/common");
const nestjs_i18n_1 = require("nestjs-i18n");
let I18nGuard = class I18nGuard {
    canActivate(context) {
        const i18n = nestjs_i18n_1.I18nContext.current();
        console.log('current language', i18n.lang);
        return true;
    }
};
exports.I18nGuard = I18nGuard;
exports.I18nGuard = I18nGuard = __decorate([
    (0, common_1.Injectable)()
], I18nGuard);
//# sourceMappingURL=i18n.guard.js.map