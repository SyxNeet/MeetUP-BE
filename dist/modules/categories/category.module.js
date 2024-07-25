"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryModule = void 0;
const curency_module_1 = require("../curency/curency.module");
const tour_price_module_1 = require("../tour-prices/tour-price.module");
const weather_module_1 = require("../weathers/weather.module");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const categories_entity_1 = require("../shared/entities/categories.entity");
const category_controller_1 = require("./category.controller");
const category_service_1 = require("./category.service");
const category_repository_1 = require("./repositories/category.repository");
let CategoryModule = class CategoryModule {
};
exports.CategoryModule = CategoryModule;
exports.CategoryModule = CategoryModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeatureAsync([
                {
                    name: categories_entity_1.Category.name,
                    useFactory: categories_entity_1.CategorySchemaFactory,
                },
            ]),
            curency_module_1.CurencyModule,
            tour_price_module_1.TourPriceModule,
            weather_module_1.TourWeatherModule,
        ],
        controllers: [category_controller_1.CategoryController],
        providers: [
            category_service_1.CategoryService,
            {
                provide: 'CategoryRepositoryInterface',
                useClass: category_repository_1.CategoryRepository,
            },
        ],
        exports: [category_service_1.CategoryService]
    })
], CategoryModule);
//# sourceMappingURL=category.module.js.map