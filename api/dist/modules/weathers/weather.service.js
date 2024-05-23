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
exports.ToursWeatherService = void 0;
const casl_ability_factory_1 = require("../../casl/casl-ability.factory");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const common_1 = require("@nestjs/common");
let ToursWeatherService = class ToursWeatherService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, caslAbilityFactory) {
        super(main_repository);
        this.main_repository = main_repository;
        this.caslAbilityFactory = caslAbilityFactory;
    }
    async findWeatherByTourId(id, options) {
        return this.main_repository.findAll({ tourId: id }, null, options);
    }
};
exports.ToursWeatherService = ToursWeatherService;
exports.ToursWeatherService = ToursWeatherService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('TourWeatherRepositoryInterface')),
    __metadata("design:paramtypes", [Object, casl_ability_factory_1.CaslAbilityFactory])
], ToursWeatherService);
//# sourceMappingURL=weather.service.js.map