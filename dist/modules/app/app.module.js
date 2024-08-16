"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppClientModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const axios_1 = require("@nestjs/axios");
const curency_module_1 = require("../curency/curency.module");
const lang_module_1 = require("../langs/lang.module");
const bookmark_module_1 = require("../bookmark/bookmark.module");
const location_module_1 = require("./modules/locations/location.module");
const special_module_1 = require("./modules/specials/special.module");
const tour_module_1 = require("./modules/tours/tour.module");
const gift_module_1 = require("./modules/gifts/gift.module");
const wifi_module_1 = require("./modules/wifis/wifi.module");
const user_module_1 = require("./modules/users/user.module");
const notication_module_1 = require("./modules/notications/notication.module");
const order_module_1 = require("./modules/orders/order.module");
const wallet_module_1 = require("./modules/wallets/wallet.module");
const transaction_module_1 = require("./modules/transactions/transaction.module");
const setting_module_1 = require("../setting/setting.module");
let AppClientModule = class AppClientModule {
};
exports.AppClientModule = AppClientModule;
exports.AppClientModule = AppClientModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([]),
            axios_1.HttpModule,
            curency_module_1.CurencyModule,
            lang_module_1.LangModule,
            bookmark_module_1.BookmarkModule,
            location_module_1.AppLocationModule,
            special_module_1.AppSpecialModule,
            tour_module_1.AppTourModule,
            gift_module_1.AppGiftModule,
            wifi_module_1.AppWifiModule,
            user_module_1.AppUserModule,
            notication_module_1.AppNoticationModule,
            order_module_1.AppOrderModule,
            wallet_module_1.AppWalletModule,
            transaction_module_1.AppTransactionModule,
            setting_module_1.SettingModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [
            app_service_1.AppService,
        ],
        exports: [app_service_1.AppService]
    })
], AppClientModule);
//# sourceMappingURL=app.module.js.map