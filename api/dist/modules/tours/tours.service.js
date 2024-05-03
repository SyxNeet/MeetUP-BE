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
const tour_entity_1 = require("./entities/tour.entity");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const common_type_1 = require("../shared/types/common.type");
const casl_ability_factory_1 = require("../../casl/casl-ability.factory");
const nestjs_i18n_1 = require("nestjs-i18n");
const tour_content_service_1 = require("../tour-content/tour.content.service");
const tour_schedule_service_1 = require("../tour-schedule/tour-schedule.service");
const tour_price_service_1 = require("../tour-prices/tour-price.service");
let ToursService = class ToursService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, caslAbilityFactory, content_service, schedule_service, price_service) {
        super(main_repository);
        this.main_repository = main_repository;
        this.caslAbilityFactory = caslAbilityFactory;
        this.content_service = content_service;
        this.schedule_service = schedule_service;
        this.price_service = price_service;
    }
    async findOne(id) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const tour = await this.main_repository.findOneById(id);
            if (tour) {
                return await this.genContent(id, lang);
            }
            else {
                throw new common_1.NotFoundException();
            }
        }
        catch (error) {
            throw error;
        }
    }
    async create(create_dto) {
        try {
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const { name, description, content, highlight, schedule, price, ...createDto } = create_dto;
            const tour = await this.main_repository.create({
                ...createDto,
                content: {
                    [lang]: {
                        name: name,
                        content: content,
                        description: description,
                        highlight: highlight
                    }
                },
            });
            if (schedule) {
                schedule.map(item => {
                    const { name, content, description, activities, ...content_before } = item;
                    this.schedule_service.create({
                        ...content_before,
                        content: {
                            [lang]: {
                                name: name,
                                content: content,
                                description: description,
                                activities: activities
                            }
                        },
                        tourId: tour._id,
                    });
                });
            }
            if (price) {
                price.map(item => {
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
                const { name, description, content, highlight, schedule, price, ...updatedto } = update_dto;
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
                if (dataUpdate) {
                    await this.main_repository.updateMo(id, dataUpdate);
                }
                if (price) {
                    const listPrice = await this.price_service.findByLangAndTourId(id);
                    const [listPriceDelete, listPriceNew, listPriceUpdate] = await Promise.all([
                        listPrice.filter(function (v) {
                            return price.every((n) => n?.id !== v?._id.toString());
                        }),
                        price.filter(function (v) {
                            return v?.id ? false : true;
                        }),
                        price.filter(function (v) {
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
                if (schedule) {
                    const listSchedule = await this.schedule_service.findByLangAndTourId(id);
                    const [listScheduleDelete, listScheduleNew, listScheduleUpdate] = await Promise.all([
                        listSchedule.filter(function (v) {
                            return schedule.every((n) => n?.id !== v?._id.toString());
                        }),
                        schedule.filter(function (v) {
                            return v?.id ? false : true;
                        }),
                        schedule.filter(function (v) {
                            return v?.id ? listSchedule.some((n) => v?.id == n?._id.toString()) : false;
                        })
                    ]);
                    await Promise.all([
                        listScheduleUpdate.map(async (v) => {
                            const { id, name, content, description, activities, ...contentScheduleUpdateItem } = v;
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
                            if (scheduleUpdateItem) {
                                await this.schedule_service.update(id, scheduleUpdateItem);
                            }
                        }),
                        listScheduleNew.map(async (v) => {
                            const { id, name, content, description, activities, ...contentScheduleUpdateItem } = v;
                            await this.schedule_service.create({
                                ...contentScheduleUpdateItem,
                                content: {
                                    [lang]: {
                                        name: name,
                                        content: content,
                                        description: description,
                                        activities: activities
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
        const tour_before = await this.main_repository.findOneById(id);
        const [schedule_beforce, price_before] = await Promise.all([
            this.schedule_service.findByLangAndTourId(tour_before._id),
            this.price_service.findByLangAndTourId(tour_before._id),
        ]);
        return {
            ...tour_before.toJSON(),
            schedules: schedule_beforce.map((i) => i.toJSON()),
            prices: price_before.map((i) => i.toJSON()),
        };
    }
};
exports.ToursService = ToursService;
exports.ToursService = ToursService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ToursRepositoryInterface')),
    __metadata("design:paramtypes", [Object, casl_ability_factory_1.CaslAbilityFactory,
        tour_content_service_1.TourContentService,
        tour_schedule_service_1.TourScheduleService,
        tour_price_service_1.TourPriceService])
], ToursService);
//# sourceMappingURL=tours.service.js.map