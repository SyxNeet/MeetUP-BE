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
exports.VendorService = void 0;
const common_1 = require("@nestjs/common");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const casl_ability_factory_1 = require("../../casl/casl-ability.factory");
const common_type_1 = require("../shared/types/common.type");
const vendor_entity_1 = require("./entities/vendor.entity");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const nestjs_i18n_1 = require("nestjs-i18n");
const config_1 = require("@nestjs/config");
const uid_1 = require("uid");
const res_vendor_dto_1 = require("./dto/res.vendor.dto");
const dayjs = require("dayjs");
let VendorService = class VendorService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(main_repository, caslAbilityFactory, configService, vendorModel) {
        super(main_repository);
        this.main_repository = main_repository;
        this.caslAbilityFactory = caslAbilityFactory;
        this.configService = configService;
        this.vendorModel = vendorModel;
    }
    async findAll(filter, projection, options) {
        try {
            const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            const { page, limit, startDate, endDate } = filter;
            let to, from;
            if (!endDate && !!startDate) {
                to = dayjs(endDate).add(1, 'day').hour(17).minute(0).second(0).toDate();
                from = dayjs(endDate).startOf('month').subtract(1, 'day').hour(7).minute(0).second(0).toDate();
            }
            if (!!startDate && !endDate) {
                from = dayjs(startDate).subtract(1, 'day').hour(7).minute(0).second(0).toDate();
                to = dayjs(startDate).endOf('month').add(1, 'day').hour(17).minute(0).second(0).toDate();
            }
            if (!!startDate && !!endDate) {
                if (dayjs(startDate).diff(endDate, 'days') > 31) {
                    throw new common_1.BadRequestException('The time period you selected exceeds the limit of 1 month', 'limit-day');
                }
                to = dayjs(endDate).add(1, 'day').hour(17).minute(0).second(0).toDate();
                from = dayjs(startDate).subtract(1, 'day').hour(16).minute(0).second(0).toDate();
            }
            const pipeline = [
                {
                    $match: {
                        'deleted_at': null
                    },
                },
                {
                    $lookup: {
                        from: 'vendors',
                        localField: 'vendorId',
                        foreignField: '_id',
                        as: 'vendorId',
                    },
                },
                {
                    $unwind: {
                        path: '$vendorId',
                        preserveNullAndEmptyArrays: true,
                    },
                },
                {
                    $lookup: {
                        from: 'files',
                        localField: 'avatar',
                        foreignField: '_id',
                        pipeline: [
                            {
                                $lookup: {
                                    from: 'storages',
                                    localField: 'storage',
                                    foreignField: '_id',
                                    as: 'storage',
                                },
                            },
                            {
                                $unwind: {
                                    path: '$storage',
                                    preserveNullAndEmptyArrays: true,
                                },
                            },
                        ],
                        as: 'avatar',
                    },
                },
                {
                    $unwind: {
                        path: '$avatar',
                        preserveNullAndEmptyArrays: true,
                    },
                },
                {
                    $lookup: {
                        from: 'orders',
                        let: { vendorId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$status", "success"] },
                                            { $eq: ["$vendorId", "$$vendorId"] },
                                            { $gte: ["$updated_at", from] },
                                            { $lte: ["$updated_at", to] },
                                        ]
                                    }
                                },
                            },
                            {
                                $group: {
                                    _id: "$vendorId",
                                    "total": { $sum: 1 },
                                    "price": { $sum: "$total" },
                                    "price_vn": { $sum: "$price.total_convert_vn" },
                                    "commission": { $sum: "$commission" },
                                    "pax": { $sum: "$pax" }
                                }
                            }
                        ],
                        as: 'revenue',
                    },
                },
                {
                    $unwind: {
                        path: '$revenue',
                        preserveNullAndEmptyArrays: true,
                    },
                },
                {
                    $project: {
                        created_at: 1,
                        updated_at: 1,
                        revenue: 1,
                        avatar: 1,
                        is_active: 1,
                        is_verify: 1,
                        whatsapp: 1,
                        code: 1,
                        email: 1,
                        name: 1
                    },
                },
            ];
            let pipelineData = [];
            let pipelineCount = [];
            if (filter?.name) {
                pipeline.push({
                    $match: {
                        $or: [
                            { [`content.${lang}.name`]: { $regex: new RegExp(filter?.name, 'i') } },
                        ],
                    },
                });
            }
            pipelineData = [
                ...pipeline,
                {
                    $sort: {
                        updated_at: -1
                    }
                },
                {
                    $skip: Number(page > 0 ? (page - 1) * limit : 0),
                },
                {
                    $limit: Number(limit),
                },
            ];
            pipelineCount = [
                ...pipeline,
                {
                    $count: 'total',
                },
            ];
            const [dataList, count] = await Promise.all([
                this.vendorModel.aggregate(pipelineData),
                this.vendorModel.aggregate(pipelineCount),
            ]);
            return {
                count: count[0].total || 0,
                items: dataList.map(item => new res_vendor_dto_1.ResVendorListDto(item))
            };
        }
        catch (error) {
            throw error;
        }
    }
    async findAllVendor(query) {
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
    async findOneById(id) {
        const lang = nestjs_i18n_1.I18nContext.current().lang;
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const data = await this.main_repository.findOneById(id);
        return new res_vendor_dto_1.ResVendorDto(data, lang, default_lang);
    }
    async create(create_dto) {
        try {
            const tour = await this.main_repository.create({ ...create_dto, code: (0, uid_1.uid)(6) });
            return tour;
        }
        catch (error) {
            throw error;
        }
    }
    async update_by(id, update_dto, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            const tour_check = new vendor_entity_1.Vendor();
            tour_check.author = tour.author;
            if (ability.can(common_type_1.Action.Update, tour_check)) {
                return this.main_repository.update(id, update_dto);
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
            const tour_check = new vendor_entity_1.Vendor();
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
            const tour_check = new vendor_entity_1.Vendor();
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
        return new res_vendor_dto_1.ResVendorDto(tour_before, lang, default_lang);
    }
};
exports.VendorService = VendorService;
exports.VendorService = VendorService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('VendorRepositoryInterface')),
    __param(3, (0, mongoose_1.InjectModel)(vendor_entity_1.Vendor.name)),
    __metadata("design:paramtypes", [Object, casl_ability_factory_1.CaslAbilityFactory,
        config_1.ConfigService,
        mongoose_2.Model])
], VendorService);
//# sourceMappingURL=vendor.service.js.map