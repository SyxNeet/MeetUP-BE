"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookmarkModule = void 0;
const curency_module_1 = require("../curency/curency.module");
const tour_repository_1 = require("../shared/repositories/tour.repository");
const tour_price_module_1 = require("../tour-prices/tour-price.module");
const tour_entity_1 = require("../shared/entities/tour.entity");
const weather_module_1 = require("../weathers/weather.module");
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const bookmark_controller_1 = require("./bookmark.controller");
const bookmark_service_1 = require("./bookmark.service");
const bookmark_entity_1 = require("./entities/bookmark.entity");
const bookmark_repository_1 = require("./repositories/bookmark.repository");
let BookmarkModule = class BookmarkModule {
};
exports.BookmarkModule = BookmarkModule;
exports.BookmarkModule = BookmarkModule = __decorate([
    (0, common_1.Module)({
        imports: [
            mongoose_1.MongooseModule.forFeature([
                { name: bookmark_entity_1.Bookmark.name, schema: bookmark_entity_1.BookmarkSchema },
                { name: tour_entity_1.Tour.name, schema: tour_entity_1.TourSchema },
            ]),
            curency_module_1.CurencyModule,
            tour_price_module_1.TourPriceModule,
            weather_module_1.TourWeatherModule,
        ],
        controllers: [bookmark_controller_1.BookmarkController],
        providers: [
            bookmark_service_1.BookmarkService,
            {
                provide: 'BookmarkRepositoryInterface',
                useClass: bookmark_repository_1.BookmarkRepository,
            },
            { provide: 'ToursRepositoryInterface', useClass: tour_repository_1.TourRepository },
        ],
        exports: [bookmark_service_1.BookmarkService]
    })
], BookmarkModule);
//# sourceMappingURL=bookmark.module.js.map