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
exports.NoticationTemplateService = void 0;
const image_dto_1 = require("../shared/dto/image.dto");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_i18n_1 = require("nestjs-i18n");
const rabbitmq_service_1 = require("../rabbitmq/rabbitmq.service");
let NoticationTemplateService = class NoticationTemplateService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, configService, rabbitMqService, cacheService) {
        super(main_repository);
        this.main_repository = main_repository;
        this.configService = configService;
        this.rabbitMqService = rabbitMqService;
        this.cacheService = cacheService;
    }
    async getAll(query, user) {
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const { page, limit, name, ...filter } = query;
        let filterData = {
            ...filter
        };
        if (query?.name) {
            filterData.name = { $regex: new RegExp(query?.name, 'i') };
        }
        let data = [];
        let options = {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
            sort: {
                created_at: -1,
            }
        };
        const dataList = await this.main_repository.findAll(filterData, null, options);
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
            const { images, ...createDto } = create_dto;
            const tour = await this.main_repository.create({
                ...createDto,
            });
            if (tour?._id) {
                await this.rabbitMqService.addQueueExchanges("notication", "send-notication", tour._id);
            }
            return await this.genContent(tour._id, lang);
        }
        catch (error) {
            throw error;
        }
    }
    async update(id, update_dto) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const { images, ...createDto } = update_dto;
            let dataUpdate = {};
            if (update_dto?.images) {
                dataUpdate.images = images?._id;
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
    async sendNoti(id) {
        try {
            const notiInfo = await this.main_repository.findOneById(id);
            if (notiInfo?._id) {
                await this.rabbitMqService.addQueueExchanges("notication", "send-notication", notiInfo._id);
            }
            return true;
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
    async serviceDelteNoticationTemplate(id, user) {
        const checkNoticationTemplate = await this.main_repository.findOneByCondition({
            product_id: id,
            customer_id: user?.id
        });
        if (checkNoticationTemplate) {
            this.main_repository.permanentlyDelete(checkNoticationTemplate._id);
            return {
                status: true,
                messager: "Delete bookmark success"
            };
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async serviceCheckNoticationTemplate(id, user) {
        if (user == undefined) {
            return false;
        }
        const checkNoticationTemplate = await this.main_repository.findOneByCondition({
            product_id: id,
            customer_id: user?.id
        });
        if (checkNoticationTemplate) {
            return true;
        }
        else {
            return false;
        }
    }
    async genContent(id, lang) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const tour_before = await this.main_repository.findOneById(id);
        const content_detail = tour_before.toJSON();
        return {
            ...content_detail,
            images: content_detail?.images ? new image_dto_1.ImageDtoType(content_detail?.images) : content_detail?.images,
        };
    }
};
exports.NoticationTemplateService = NoticationTemplateService;
exports.NoticationTemplateService = NoticationTemplateService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('NoticationTemplateRepositoryInterface')),
    __param(3, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, config_1.ConfigService,
        rabbitmq_service_1.RabbitMqService,
        cache_manager_1.Cache])
], NoticationTemplateService);
//# sourceMappingURL=notication-template.service.js.map