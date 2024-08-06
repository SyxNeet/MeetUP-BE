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
exports.ToursService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const tour_entity_1 = require("../shared/entities/tour.entity");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const common_type_1 = require("../shared/types/common.type");
const casl_ability_factory_1 = require("../../casl/casl-ability.factory");
const nestjs_i18n_1 = require("nestjs-i18n");
const tour_content_service_1 = require("../tour-content/tour.content.service");
const tour_schedule_service_1 = require("../tour-schedule/tour-schedule.service");
const tour_price_service_1 = require("../tour-prices/tour-price.service");
const tour_service_service_1 = require("../tour-service/tour-service.service");
const rabbitmq_service_1 = require("../rabbitmq/rabbitmq.service");
let ToursService = class ToursService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, caslAbilityFactory, content_service, schedule_service, price_service, service_service, configService, rabbitMqService) {
        super(main_repository);
        this.main_repository = main_repository;
        this.caslAbilityFactory = caslAbilityFactory;
        this.content_service = content_service;
        this.schedule_service = schedule_service;
        this.price_service = price_service;
        this.service_service = service_service;
        this.configService = configService;
        this.rabbitMqService = rabbitMqService;
    }
    async findAll(filter, projection, options) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            let queryFilter = {};
            if (filter?.name) {
                queryFilter[`content.${lang}.name`] = { $regex: new RegExp(filter?.name, 'i') };
            }
            const dataList = await this.main_repository.findAll(queryFilter, projection, options);
            let data = [];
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
        catch (error) {
            throw error;
        }
    }
    async findOne(id) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const tour = await this.main_repository.findOneById(id);
            if (tour) {
                return await this.genContent(id, lang);
            }
            else {
                return {};
            }
        }
        catch (error) {
            throw error;
        }
    }
    async createModify(create_dto, user) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const { name, description, content, highlight, vendorId, schedules, QandA, langs, extra_service, utilitiesIncluded_input, exclusionUtility_input, infoOther, images, shortVideo, prices, ...createDto } = create_dto;
            const priceFirst = prices.length > 0 ? prices?.[0]?.price : 0;
            const tour = await this.main_repository.create({
                ...createDto,
                price: priceFirst,
                images: images.map(item => (item?.id ? item?.id : item?._id)),
                shortVideo: shortVideo.map(item => (item?.id ? item?.id : item?._id)),
                lang: langs.map(item => {
                    if (typeof item == "string") {
                        return item;
                    }
                    else {
                        return item?.slug;
                    }
                }),
                content: {
                    [lang]: {
                        name: name,
                        content: content,
                        description: description,
                        highlight: highlight,
                        QandA: QandA,
                        infoOther: infoOther,
                        utilitiesIncluded_input,
                        exclusionUtility_input
                    }
                },
                author: user?._id,
                vendorId: typeof vendorId == "string" ? vendorId : (vendorId?.id ? vendorId?.id : vendorId?._id)
            });
            if (extra_service) {
                extra_service.map(item => {
                    const { name, unit, ...content_before } = item;
                    this.service_service.create({
                        ...content_before,
                        content: {
                            [lang]: {
                                name: name,
                                unit
                            }
                        },
                        tourId: tour._id,
                    });
                });
            }
            if (schedules) {
                schedules.map(item => {
                    const { name, content, images, description, activities, time, food, ...content_before } = item;
                    this.schedule_service.create({
                        ...content_before,
                        images: images?.length > 0 ? images.map((i) => (i?.id ? i?.id : i?._id)) : null,
                        content: {
                            [lang]: {
                                name: name,
                                content: content,
                                description: description,
                                activities: activities,
                                time: time,
                                food
                            }
                        },
                        tourId: tour._id,
                    });
                });
            }
            if (prices) {
                prices.map(item => {
                    const { name, ...content } = item;
                    this.price_service.create({
                        ...content,
                        content: {
                            [lang]: {
                                name: name
                            }
                        },
                        tourId: tour._id,
                    });
                });
            }
            await this.rabbitMqService.addQueueExchanges("tour", "tripadvisor", tour._id);
            return await this.genContent(tour._id, lang);
        }
        catch (error) {
            throw error;
        }
    }
    async update_by(id, update_dto, user) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            const tour_check = new tour_entity_1.Tour();
            tour_check.author = tour.author;
            if (ability.can(common_type_1.Action.Update, tour_check)) {
                const { name, langs, description, utilitiesIncluded_input, extra_service, exclusionUtility_input, trip_advisor_url, content, highlight, QandA, vendorId, infoOther, images, shortVideo, schedules, prices, ...updatedto } = update_dto;
                let dataUpdate = updatedto;
                if (name) {
                    dataUpdate[`content.${lang}.name`] = name;
                }
                if (description) {
                    dataUpdate[`content.${lang}.description`] = description;
                }
                if (content) {
                    dataUpdate[`content.${lang}.content`] = content;
                }
                if (highlight) {
                    dataUpdate[`content.${lang}.highlight`] = highlight;
                }
                if (QandA) {
                    dataUpdate[`content.${lang}.QandA`] = QandA;
                }
                if (infoOther) {
                    dataUpdate[`content.${lang}.infoOther`] = infoOther;
                }
                if (utilitiesIncluded_input) {
                    dataUpdate[`content.${lang}.utilitiesIncluded_input`] = utilitiesIncluded_input;
                }
                if (exclusionUtility_input) {
                    dataUpdate[`content.${lang}.exclusionUtility_input`] = exclusionUtility_input;
                }
                if (images) {
                    dataUpdate[`images`] = images.map(item => typeof item == "string" ? item : (item?.id ? item?.id : item?._id));
                }
                if (shortVideo) {
                    dataUpdate[`shortVideo`] = shortVideo.map(item => typeof item == "string" ? item : (item?.id ? item?.id : item?._id));
                }
                if (vendorId) {
                    dataUpdate[`vendorId`] = typeof vendorId == "string" ? vendorId : (vendorId?.id ? vendorId?.id : vendorId?._id);
                }
                if (update_dto?.trip_advisor_url && update_dto?.trip_advisor_url != tour?.trip_advisor_url) {
                    await this.rabbitMqService.addQueueExchanges("tour", "tripadvisor", tour._id);
                }
                if (update_dto?.prices) {
                    const priceFirst = prices.length > 0 ? prices?.[0]?.price : 0;
                    dataUpdate[`price`] = priceFirst;
                }
                if (langs) {
                    dataUpdate.langs = langs.map(item => {
                        if (typeof item == "string") {
                            return item;
                        }
                        else {
                            return item?.slug;
                        }
                    });
                }
                if (dataUpdate) {
                    await this.main_repository.updateMo(id, dataUpdate);
                }
                if (extra_service) {
                    const listService = await this.service_service.findByLangAndTourId(id);
                    const [listServiceDelete, listServiceNew, listServiceUpdate] = await Promise.all([
                        listService.filter(function (v) {
                            return extra_service.every((n) => n?.id !== v?._id.toString());
                        }),
                        extra_service.filter(function (v) {
                            return v?.id ? false : true;
                        }),
                        extra_service.filter(function (v) {
                            return v?.id ? listService.some((n) => v?.id == n?._id.toString()) : false;
                        })
                    ]);
                    await Promise.all([
                        listServiceUpdate.map(async (v) => {
                            const { id, name, unit, ...contentServiceUpdateItem } = v;
                            let serviceUpdateItem = contentServiceUpdateItem;
                            if (name) {
                                serviceUpdateItem[`content.${lang}.name`] = name;
                            }
                            if (unit) {
                                serviceUpdateItem[`content.${lang}.unit`] = unit;
                            }
                            if (serviceUpdateItem) {
                                await this.service_service.update(id, serviceUpdateItem);
                            }
                        }),
                        listServiceNew.map(async (v) => {
                            const { id, name, unit, ...contentServiceUpdateItem } = v;
                            await this.service_service.create({
                                ...contentServiceUpdateItem,
                                content: {
                                    [lang]: {
                                        name: name,
                                        unit
                                    }
                                },
                                tourId: tour._id,
                            });
                        }),
                        listServiceDelete.map(async (v) => {
                            await this.service_service.delete(v._id, user);
                        }),
                    ]);
                }
                if (prices) {
                    const listPrice = await this.price_service.findByLangAndTourId(id);
                    const [listPriceDelete, listPriceNew, listPriceUpdate] = await Promise.all([
                        listPrice.filter(function (v) {
                            return prices.every((n) => n?.id !== v?._id.toString());
                        }),
                        prices.filter(function (v) {
                            return v?.id ? false : true;
                        }),
                        prices.filter(function (v) {
                            return v?.id ? listPrice.some((n) => v?.id == n?._id.toString()) : false;
                        })
                    ]);
                    await Promise.all([
                        listPriceUpdate.map(async (v) => {
                            const { id, name, ...contentPriceUpdateItem } = v;
                            let priceUpdateItem = contentPriceUpdateItem;
                            if (name) {
                                priceUpdateItem[`content.${lang}.name`] = name;
                            }
                            if (priceUpdateItem) {
                                await this.price_service.update(id, priceUpdateItem);
                            }
                        }),
                        listPriceNew.map(async (v) => {
                            const { id, name, ...contentPriceUpdateItem } = v;
                            await this.price_service.create({
                                ...contentPriceUpdateItem,
                                content: {
                                    [lang]: {
                                        name: name,
                                    }
                                },
                                tourId: tour._id,
                            });
                        }),
                        listPriceDelete.map(async (v) => {
                            await this.price_service.delete(v._id, user);
                        }),
                    ]);
                }
                if (schedules) {
                    const listSchedule = await this.schedule_service.findByLangAndTourId(id);
                    const [listScheduleDelete, listScheduleNew, listScheduleUpdate] = await Promise.all([
                        listSchedule.filter(function (v) {
                            return schedules.every((n) => n?.id !== v?._id.toString());
                        }),
                        schedules.filter(function (v) {
                            return v?.id ? false : true;
                        }),
                        schedules.filter(function (v) {
                            return v?.id ? listSchedule.some((n) => v?.id == n?._id.toString()) : false;
                        })
                    ]);
                    await Promise.all([
                        listScheduleUpdate.map(async (v) => {
                            const { id, name, images, content, description, activities, food, time, ...contentScheduleUpdateItem } = v;
                            let scheduleUpdateItem = contentScheduleUpdateItem;
                            if (name) {
                                scheduleUpdateItem[`content.${lang}.name`] = name;
                            }
                            if (content) {
                                scheduleUpdateItem[`content.${lang}.content`] = content;
                            }
                            if (description) {
                                scheduleUpdateItem[`content.${lang}.description`] = description;
                            }
                            if (activities) {
                                scheduleUpdateItem[`content.${lang}.activities`] = activities;
                            }
                            if (time) {
                                scheduleUpdateItem[`content.${lang}.time`] = time;
                            }
                            if (food) {
                                scheduleUpdateItem[`content.${lang}.food`] = food;
                            }
                            if (images) {
                                scheduleUpdateItem.images = images.map(k => (k?.id ? k?.id : k?._id));
                            }
                            if (scheduleUpdateItem) {
                                await this.schedule_service.update(id, scheduleUpdateItem);
                            }
                        }),
                        listScheduleNew.map(async (v) => {
                            const { id, name, images, content, description, time, food, activities, ...contentScheduleUpdateItem } = v;
                            await this.schedule_service.create({
                                ...contentScheduleUpdateItem,
                                images: images.map((i) => (i?.id ? i?.id : i?._id)),
                                content: {
                                    [lang]: {
                                        name: name,
                                        content: content,
                                        description: description,
                                        activities: activities,
                                        time: time,
                                        food
                                    }
                                },
                                tourId: tour._id,
                            });
                        }),
                        listScheduleDelete.map(async (v) => {
                            await this.schedule_service.delete(v._id, user);
                        }),
                    ]);
                }
                return await this.genContent(id, lang);
            }
            else {
                throw new common_1.BadRequestException('Wrong permission!!', 'not-permission');
            }
        }
        catch (error) {
            throw error;
        }
    }
    async delete(id, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            const tour_check = new tour_entity_1.Tour();
            tour_check.author = tour.author;
            if (ability.can(common_type_1.Action.Delete, tour_check)) {
                return this.main_repository.softDelete(id);
            }
            else {
                throw new common_1.BadRequestException('Wrong permission!!', 'not-permission');
            }
        }
        catch (error) {
            throw error;
        }
    }
    async permanentlyDelete(id, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            const tour_check = new tour_entity_1.Tour();
            tour_check.author = tour.author;
            if (ability.can(common_type_1.Action.PerDelete, tour_check)) {
                return this.main_repository.permanentlyDelete(id);
            }
            else {
                throw new common_1.BadRequestException('Wrong permission!!', 'not-permission');
            }
        }
        catch (error) {
            throw error;
        }
    }
    async genContent(id, lang) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const tour_before = await this.main_repository.findOneById(id);
        const [schedule_beforce, price_before, service_before] = await Promise.all([
            this.schedule_service.findByLangAndTourId(tour_before._id),
            this.price_service.findByLangAndTourId(tour_before._id),
            this.service_service.findByLangAndTourId(tour_before._id),
            this.service_service.findByLangAndTourId(tour_before._id),
        ]);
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
            schedules: schedule_beforce.map((i) => {
                const content_detail_schedules = i.toJSON();
                let content_detail_lang = {};
                if (lang == default_lang) {
                    content_detail_lang = content_detail_schedules?.content.hasOwnProperty(`${lang}`) ? content_detail_schedules?.content[`${lang}`] : {};
                }
                else {
                    content_detail_lang = content_detail_schedules?.content.hasOwnProperty(`${lang}`) ? content_detail_schedules?.content[`${lang}`] : content_detail_schedules?.content[`${default_lang}`];
                }
                return {
                    ...content_detail_schedules,
                    name: content_detail_lang?.name,
                    content: content_detail_lang?.content,
                    description: content_detail_lang?.description,
                    activities: content_detail_lang?.activities,
                    time: content_detail_lang?.time,
                    food: content_detail_lang?.food,
                };
            }),
            prices: price_before.map((i) => {
                const content_detail_price = i.toJSON();
                let content_detail_price_lang = {};
                if (lang == default_lang) {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : {};
                }
                else {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : content_detail_price?.content[`${default_lang}`];
                }
                return {
                    ...content_detail_price,
                    name: content_detail_price_lang?.name,
                };
            }),
            extra_service: service_before.map((i) => {
                const content_detail_service = i.toJSON();
                let content_detail_service_lang = {};
                if (lang == default_lang) {
                    content_detail_service_lang = content_detail_service?.content.hasOwnProperty(`${lang}`) ? content_detail_service?.content[`${lang}`] : {};
                }
                else {
                    content_detail_service_lang = content_detail_service?.content.hasOwnProperty(`${lang}`) ? content_detail_service?.content[`${lang}`] : content_detail_service?.content[`${default_lang}`];
                }
                return {
                    ...content_detail_service,
                    name: content_detail_service_lang?.name,
                    unit: content_detail_service_lang?.unit,
                };
            }),
            name: content_detail_lang?.name,
            description: content_detail_lang?.description,
            content: content_detail_lang?.content,
            highlight: content_detail_lang?.highlight,
            QandA: content_detail_lang?.QandA,
            infoOther: content_detail_lang?.infoOther,
            utilitiesIncluded_input: content_detail_lang?.utilitiesIncluded_input,
            exclusionUtility_input: content_detail_lang?.exclusionUtility_input,
        };
    }
    async getTourByTravelType(id, limit = 6) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            let data = [];
            const tours = await this.main_repository.findAllNoCount({
                travel_type: id,
                is_active: true
            }, null, {
                limit: limit
            });
            if (tours) {
                for (let index = 0; index < tours.length; index++) {
                    const element = tours[index];
                    const info = await this.genContent(element, lang);
                    data.push(info);
                }
            }
            return data;
        }
        catch (error) {
            throw error;
        }
    }
};
exports.ToursService = ToursService;
exports.ToursService = ToursService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ToursRepositoryInterface')),
    __metadata("design:paramtypes", [Object, casl_ability_factory_1.CaslAbilityFactory,
        tour_content_service_1.TourContentService,
        tour_schedule_service_1.TourScheduleService,
        tour_price_service_1.TourPriceService,
        tour_service_service_1.TourServiceService,
        config_1.ConfigService,
        rabbitmq_service_1.RabbitMqService])
], ToursService);
//# sourceMappingURL=tours.service.js.map