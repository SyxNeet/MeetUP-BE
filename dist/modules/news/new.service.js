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
exports.NewService = void 0;
const common_1 = require("@nestjs/common");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const config_1 = require("@nestjs/config");
const cache_manager_1 = require("@nestjs/cache-manager");
const nestjs_i18n_1 = require("nestjs-i18n");
const curency_service_1 = require("../curency/curency.service");
const tour_price_service_1 = require("../tour-prices/tour-price.service");
const weather_service_1 = require("../weathers/weather.service");
const image_dto_1 = require("../shared/dto/image.dto");
const res_category_dto_1 = require("../categories/dto/res.category.dto");
const res_location_dto_1 = require("../locations/dto/res.location.dto");
let NewService = class NewService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, configService, curency_service, price_service, weather_service, cacheService) {
        super(main_repository);
        this.main_repository = main_repository;
        this.configService = configService;
        this.curency_service = curency_service;
        this.price_service = price_service;
        this.weather_service = weather_service;
        this.cacheService = cacheService;
    }
    async getAll(query, user) {
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const { page, limit, ...filter } = query;
        let data = [];
        let options = {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
            sort: {
                created_at: -1,
            }
        };
        const dataList = await this.main_repository.findAll({}, null, options);
        if (dataList) {
            for await (const index of dataList.items) {
                const info = await this.genContent(index?._id, lang);
                data.push(info);
            }
        }
        return {
            count: dataList?.count,
            items: data
        };
    }
    async createModify(create_dto, user) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const { name, description, images, ...createDto } = create_dto;
            const tour = await this.main_repository.create({
                ...createDto,
                content: {
                    [lang]: {
                        name: name,
                        description: description,
                    }
                },
            });
            return await this.genContent(tour._id, lang);
        }
        catch (error) {
            throw error;
        }
    }
    async update(id, update_dto) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const { name, description, images, ...createDto } = update_dto;
            let dataUpdate = {};
            if (update_dto?.images) {
                dataUpdate.images = images?._id;
            }
            if (update_dto?.name) {
                dataUpdate[`content.${lang}.name`] = name;
            }
            if (update_dto?.description) {
                dataUpdate[`content.${lang}.description`] = description;
            }
            const tour = await this.main_repository.update(id, {
                ...createDto,
                ...dataUpdate,
            });
            return await this.genContent(tour._id, lang);
        }
        catch (error) {
            throw error;
        }
    }
    async findOne(id) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            return await this.genContent(id, lang);
        }
        catch (error) {
            throw error;
        }
    }
    async genContent(id, lang) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const tour_before = await this.main_repository.findOneById(id);
        const content_detail = tour_before.toJSON();
        let content_detail_lang = {};
        if (lang == default_lang) {
            content_detail_lang = content_detail?.content.hasOwnProperty(`${lang}`) ? content_detail?.content[`${lang}`] : {};
        }
        else {
            content_detail_lang = content_detail?.content.hasOwnProperty(`${lang}`) ? content_detail?.content[`${lang}`] : content_detail?.content[`${default_lang}`];
        }
        return {
            ...content_detail,
            images: content_detail?.images ? new image_dto_1.ImageDtoType(content_detail?.images) : content_detail?.images,
            categoryId: content_detail?.categoryId ? new res_category_dto_1.ResCategoryItem(content_detail.categoryId, lang, default_lang) : null,
            locationId: content_detail?.locationId ? content_detail?.locationId.map(item => new res_location_dto_1.ResLocationItem(item, lang, default_lang)) : [],
            name: content_detail_lang?.name,
            description: content_detail_lang?.description,
        };
    }
};
exports.NewService = NewService;
exports.NewService = NewService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('NewRepositoryInterface')),
    __param(5, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, config_1.ConfigService,
        curency_service_1.CurencyService,
        tour_price_service_1.TourPriceService,
        weather_service_1.ToursWeatherService,
        cache_manager_1.Cache])
], NewService);
//# sourceMappingURL=new.service.js.map