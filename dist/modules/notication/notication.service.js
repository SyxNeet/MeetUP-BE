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
exports.NoticationService = void 0;
const image_dto_1 = require("../shared/dto/image.dto");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nestjs_i18n_1 = require("nestjs-i18n");
const nestjs_rabbitmq_1 = require("@golevelup/nestjs-rabbitmq");
const status_enum_1 = require("../shared/enums/status.enum");
let NoticationService = class NoticationService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, templateRepository, usersRepository, configService, cacheService) {
        super(main_repository);
        this.main_repository = main_repository;
        this.templateRepository = templateRepository;
        this.usersRepository = usersRepository;
        this.configService = configService;
        this.cacheService = cacheService;
    }
    async getAll(query, user) {
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const { page, limit, name, ...filter } = query;
        let filterData = {
            ...filter
        };
        if (query?.name) {
            filterData.title = { $regex: new RegExp(query?.name, 'i') };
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
    async findOne(id) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            return await this.genContent(id, lang);
        }
        catch (error) {
            throw error;
        }
    }
    async serviceDelteNotication(id, user) {
        const checkNotication = await this.main_repository.findOneByCondition({
            product_id: id,
            customer_id: user?.id
        });
        if (checkNotication) {
            this.main_repository.permanentlyDelete(checkNotication._id);
            return {
                status: true,
                messager: "Delete bookmark success"
            };
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async serviceCheckNotication(id, user) {
        if (user == undefined) {
            return false;
        }
        const checkNotication = await this.main_repository.findOneByCondition({
            product_id: id,
            customer_id: user?.id
        });
        if (checkNotication) {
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
    async handleEmailNewOrder(msg) {
        try {
            const orderInfo = await this.templateRepository.findOneById(msg);
            let datainsert = [];
            if (orderInfo?._id) {
                await this.templateRepository.update(orderInfo?._id, {
                    is_status: status_enum_1.EStatus.sending
                });
                const listUser = await this.usersRepository.findAllNoCount({
                    'deleted_at': null
                });
                for await (const item of listUser) {
                    await this.main_repository.create({
                        userId: item._id,
                        is_status: true,
                        is_read: false,
                        content: orderInfo?.description,
                        type: 'all',
                        title: orderInfo.name,
                        images: orderInfo.images,
                        templateId: orderInfo?._id
                    });
                }
                await this.templateRepository.update(orderInfo?._id, {
                    is_status: status_enum_1.EStatus.sended
                });
            }
            console.log('Done Notication: ', msg);
            return true;
        }
        catch (error) {
            console.log('error', error);
            return false;
        }
    }
};
exports.NoticationService = NoticationService;
__decorate([
    (0, nestjs_rabbitmq_1.RabbitSubscribe)({
        exchange: 'notication',
        routingKey: 'send-notication',
        queue: 'send-notication',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], NoticationService.prototype, "handleEmailNewOrder", null);
exports.NoticationService = NoticationService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('NoticationRepositoryInterface')),
    __param(1, (0, common_1.Inject)('NoticationTemplateRepositoryInterface')),
    __param(2, (0, common_1.Inject)('UsersRepositoryInterface')),
    __param(4, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, Object, Object, config_1.ConfigService,
        cache_manager_1.Cache])
], NoticationService);
//# sourceMappingURL=notication.service.js.map