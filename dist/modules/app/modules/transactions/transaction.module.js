"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppTransactionModule = void 0;
const curency_module_1 = require("../../../curency/curency.module");
const Transaction_entity_1 = require("../../../shared/entities/Transaction.entity");
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const transaction_repository_1 = require("./repositories/transaction.repository");
const transaction_service_1 = require("./transaction.service");
let AppTransactionModule = class AppTransactionModule {
};
exports.AppTransactionModule = AppTransactionModule;
exports.AppTransactionModule = AppTransactionModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule,
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: Transaction_entity_1.Transaction.name,
                    useFactory: Transaction_entity_1.TransactionSchemaFactory,
                },
            ]),
            axios_1.HttpModule,
            curency_module_1.CurencyModule,
        ],
        controllers: [],
        providers: [
            transaction_service_1.AppTransactionService,
            { provide: 'TransactionRepositoryInterface', useClass: transaction_repository_1.TransactionRepository },
        ],
        exports: [transaction_service_1.AppTransactionService]
    })
], AppTransactionModule);
//# sourceMappingURL=transaction.module.js.map