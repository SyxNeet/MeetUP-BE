"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppOrderModule = void 0;
const curency_module_1 = require("../../../curency/curency.module");
const lang_module_1 = require("../../../langs/lang.module");
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const order_controller_1 = require("./order.controller");
const order_service_1 = require("./order.service");
const order_repository_1 = require("./repositories/order.repository");
const order_entity_1 = require("../../../shared/entities/order.entity");
const commission_service_1 = require("../../../commission/commission.service");
const order_module_1 = require("../../../orders/order.module");
const tours_module_1 = require("../../../tours/tours.module");
const gift_repository_1 = require("../../../shared/repositories/gift.repository");
const gift_entity_1 = require("../../../shared/entities/gift.entity");
const commission_entity_1 = require("../../../commission/entities/commission.entity");
const tour_service_module_1 = require("../../../tour-service/tour-service.module");
const tour_price_module_1 = require("../../../tour-prices/tour-price.module");
const user_module_1 = require("../users/user.module");
const wallet_entity_1 = require("../../../shared/entities/wallet.entity");
const wallet_module_1 = require("../wallets/wallet.module");
const transaction_module_1 = require("../transactions/transaction.module");
const tour_entity_1 = require("../../../shared/entities/tour.entity");
const tour_repository_1 = require("../../../shared/repositories/tour.repository");
const user_entity_1 = require("../../../shared/entities/user.entity");
const users_repository_1 = require("../../../shared/repositories/users.repository");
const rabbitmq_module_1 = require("../../../rabbitmq/rabbitmq.module");
let AppOrderModule = class AppOrderModule {
};
exports.AppOrderModule = AppOrderModule;
exports.AppOrderModule = AppOrderModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: order_entity_1.Order.name,
                    useFactory: order_entity_1.OrderSchemaFactory,
                },
                {
                    name: tour_entity_1.Tour.name,
                    useFactory: tour_entity_1.TourSchemaFactory,
                },
                {
                    name: gift_entity_1.Gift.name,
                    useFactory: gift_entity_1.GiftSchemaFactory,
                },
                {
                    name: commission_entity_1.Commission.name,
                    useFactory: commission_entity_1.CommisisonSchemaFactory,
                },
                {
                    name: wallet_entity_1.Wallet.name,
                    useFactory: wallet_entity_1.WalletSchemaFactory,
                },
                {
                    name: user_entity_1.User.name,
                    useFactory: user_entity_1.UserSchemaFactory,
                },
            ]),
            axios_1.HttpModule,
            curency_module_1.CurencyModule,
            lang_module_1.LangModule,
            tours_module_1.ToursModule,
            order_module_1.OrderModule,
            tour_service_module_1.TourServiceModule,
            tour_price_module_1.TourPriceModule,
            user_module_1.AppUserModule,
            rabbitmq_module_1.RabbitMqModule,
            (0, common_1.forwardRef)(() => wallet_module_1.AppWalletModule),
            (0, common_1.forwardRef)(() => transaction_module_1.AppTransactionModule),
        ],
        controllers: [order_controller_1.AppOrderController],
        providers: [
            order_service_1.AppOrderService,
            commission_service_1.CommissionService,
            { provide: 'OrderRepositoryInterface', useClass: order_repository_1.OrderRepository },
            { provide: 'TourRepositoryInterface', useClass: tour_repository_1.TourRepository },
            { provide: 'GiftRepositoryInterface', useClass: gift_repository_1.GiftRepository },
            { provide: 'UserRepositoryInterface', useClass: users_repository_1.UsersRepository },
        ],
        exports: [order_service_1.AppOrderService]
    })
], AppOrderModule);
//# sourceMappingURL=order.module.js.map