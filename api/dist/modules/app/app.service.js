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
exports.AppService = void 0;
const common_1 = require("@nestjs/common");
const tours_service_1 = require("../tours/tours.service");
let AppService = class AppService {
    constructor(main_repository, tourService) {
        this.main_repository = main_repository;
        this.tourService = tourService;
    }
    async getHomeTour(body) {
        let data = [];
        data.push({
            title: "Location",
            type: 'travel-tour-location',
            style: 'horizontal',
        });
        data.push({
            id: "66482a46684a48719f0eec44",
            title: "Best choice this month",
            type: 'travel-tour',
            style: "slide",
            children: await this.tourService.getTourByTravelType("66482a46684a48719f0eec44")
        });
        data.push({
            id: "662f68a40952fc0c15589399",
            title: "Culture",
            type: 'travel-tour',
            style: 'horizontal',
            children: await this.tourService.getTourByTravelType("662f68a40952fc0c15589399")
        });
        data.push({
            id: "66482a24684a48719f0eec42",
            title: "Advantures",
            type: 'travel-tour',
            style: 'horizontal',
            children: await this.tourService.getTourByTravelType("66482a24684a48719f0eec42")
        });
        data.push({
            id: "66482a42684a48719f0eec43",
            title: "Food tour",
            type: 'travel-tour',
            style: 'horizontal',
            children: await this.tourService.getTourByTravelType("66482a42684a48719f0eec43")
        });
        return data;
    }
};
exports.AppService = AppService;
exports.AppService = AppService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ToursRepositoryInterface')),
    __metadata("design:paramtypes", [Object, tours_service_1.ToursService])
], AppService);
//# sourceMappingURL=app.service.js.map