"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const order_service_1 = require("./order.service");
const order_repository_1 = require("./repositories/order.repository");
const order_controller_1 = require("./order.controller");
const curency_module_1 = require("../curency/curency.module");
const tour_price_module_1 = require("../tour-prices/tour-price.module");
const tour_service_module_1 = require("../tour-service/tour-service.module");
const tours_module_1 = require("../tours/tours.module");
const gift_entity_1 = require("../shared/entities/gift.entity");
const gift_module_1 = require("../cms/modules/gift/gift.module");
const gift_repository_1 = require("../shared/repositories/gift.repository");
const order_entity_1 = require("../shared/entities/order.entity");
const email_module_1 = require("../email/email.module");
const transaction_entity_1 = require("../shared/entities/transaction.entity");
let OrderModule = class OrderModule {
};
exports.OrderModule = OrderModule;
exports.OrderModule = OrderModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeature([
                {
                    name: order_entity_1.Order.name,
                    schema: order_entity_1.OrderSchema,
                },
                {
                    name: gift_entity_1.Gift.name,
                    schema: gift_entity_1.GiftSchema,
                },
                {
                    name: transaction_entity_1.Transaction.name,
                    schema: transaction_entity_1.TransactionSchema,
                }
            ]),
            curency_module_1.CurencyModule,
            tours_module_1.ToursModule,
            tour_price_module_1.TourPriceModule,
            tour_service_module_1.TourServiceModule,
            gift_module_1.GiftModule,
            email_module_1.EmailModule,
        ],
        controllers: [order_controller_1.OrderController],
        providers: [
            order_service_1.OrderService,
            { provide: 'OrderRepositoryInterface', useClass: order_repository_1.OrderRepository },
            { provide: 'GiftRepositoryInterface', useClass: gift_repository_1.GiftRepository },
        ],
        exports: [order_service_1.OrderService],
    })
], OrderModule);
//# sourceMappingURL=order.module.js.map