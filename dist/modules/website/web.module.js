"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebClientModule = void 0;
const bookmark_module_1 = require("../bookmark/bookmark.module");
const curency_module_1 = require("../curency/curency.module");
const lang_module_1 = require("../langs/lang.module");
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const web_service_1 = require("./web.service");
const tour_module_1 = require("./modules/tours/tour.module");
let WebClientModule = class WebClientModule {
};
exports.WebClientModule = WebClientModule;
exports.WebClientModule = WebClientModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([]),
            axios_1.HttpModule,
            curency_module_1.CurencyModule,
            lang_module_1.LangModule,
            bookmark_module_1.BookmarkModule,
            tour_module_1.WebTourModule,
        ],
        controllers: [],
        providers: [
            web_service_1.WebService
        ],
        exports: [web_service_1.WebService]
    })
], WebClientModule);
//# sourceMappingURL=web.module.js.map