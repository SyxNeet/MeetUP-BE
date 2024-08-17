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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const user_roles_service_1 = require("../user-roles/user-roles.service");
const user_role_entity_1 = require("../user-roles/entities/user-role.entity");
const user_entity_1 = require("../shared/entities/user.entity");
const res_user_dto_1 = require("./dto/res.user.dto");
const mongoose_1 = require("mongoose");
const mongoose_2 = require("@nestjs/mongoose");
const dayjs = require("dayjs");
let UsersService = class UsersService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(userModel, users_repository, user_roles_service) {
        super(users_repository);
        this.userModel = userModel;
        this.users_repository = users_repository;
        this.user_roles_service = user_roles_service;
    }
    async create(create_dto) {
        let user_role = await this.user_roles_service.findOneByCondition({
            name: user_role_entity_1.USER_ROLE.USER,
        });
        if (!user_role) {
            user_role = await this.user_roles_service.create({
                name: user_role_entity_1.USER_ROLE.USER,
            });
        }
        const user = await this.users_repository.create({
            ...create_dto,
            role: user_role,
        });
        return user;
    }
    async findOneById(id) {
        const userInfo = await this.users_repository.findOneById(id);
        return new res_user_dto_1.ResuserDto(userInfo);
    }
    async findAll(filter, projection, options) {
        let queryFilter = {};
        if (filter?.name) {
            queryFilter.name = { $regex: new RegExp(filter?.name, 'i') };
        }
        return await this.users_repository.findAllWithSubFields(queryFilter, projection, options, ['role', 'provider_code']);
    }
    async findAllUser(query) {
        const { page, limit, name, startDate, endDate, orderBy, order } = query;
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
                $lookup: {
                    from: 'vendors',
                    localField: 'provider_code',
                    foreignField: '_id',
                    as: 'vendors',
                },
            },
            {
                $unwind: {
                    path: '$vendors',
                    preserveNullAndEmptyArrays: true,
                },
            },
            {
                $lookup: {
                    from: 'orders',
                    let: { userId: "$_id" },
                    pipeline: [
                        {
                            $match: {
                                $expr: {
                                    $and: [
                                        { $eq: ["$status", "success"] },
                                        { $eq: ["$customer_id", "$$userId"] },
                                        { $gte: ["$updated_at", from] },
                                        { $lte: ["$updated_at", to] },
                                    ]
                                }
                            },
                        },
                        {
                            $group: {
                                _id: "$customer_id",
                                "total": { $sum: 1 },
                                "price": { $sum: "$total" },
                                "price_vn": { $sum: "$price.total_convert_vn" },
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
                    'vendors.email': '$vendors.email',
                    'vendors.name': '$vendors.name',
                    'vendors.code': '$vendors.code',
                    'vendors.companyName': '$vendors.companyName',
                    'vendors.hotline': '$vendors.hotline',
                    'vendors.whatsapp': '$vendors.whatsapp',
                    status: 1,
                    created_at: 1,
                    updated_at: 1,
                    name: 1,
                    email: 1,
                    whatsapp_contact: 1,
                    lang: 1,
                    avatar: 1,
                    isFirstOrder: 1,
                    birthday: 1,
                    revenue: 1,
                },
            },
        ];
        let pipelineData = [];
        let pipelineCount = [];
        if (name) {
            pipeline.push({
                $match: {
                    $or: [
                        { 'name': { $regex: new RegExp(name, 'i') } },
                        { 'email': { $regex: new RegExp(name, 'i') } },
                    ],
                },
            });
        }
        pipelineData = [
            ...pipeline
        ];
        if (orderBy && order) {
            pipelineData.push({
                $sort: {
                    [orderBy]: order === "asc" ? 1 : -1
                }
            });
        }
        else {
            pipelineData.push({
                $sort: {
                    updated_at: -1
                }
            });
        }
        pipelineData.push({
            $skip: Number(page > 0 ? (page - 1) * limit : 0),
        }, {
            $limit: Number(limit),
        });
        pipelineCount = [
            ...pipeline,
            {
                $count: 'total',
            },
        ];
        const [listOrder, count] = await Promise.all([
            this.userModel.aggregate(pipelineData),
            this.userModel.aggregate(pipelineCount),
        ]);
        return {
            count: count[0].total || 0,
            items: listOrder,
        };
    }
    async getUserByEmail(email) {
        try {
            const user = await this.users_repository.findOneByCondition({ email });
            if (!user) {
                throw new common_1.NotFoundException();
            }
            return user;
        }
        catch (error) {
            throw error;
        }
    }
    async getUserWithRole(user_id) {
        try {
            return await this.users_repository.getUserWithRole(user_id);
        }
        catch (error) {
            throw error;
        }
    }
    async setCurrentRefreshToken(id, hashed_token) {
        try {
            await this.users_repository.update(id, {
                current_refresh_token: hashed_token,
            });
        }
        catch (error) {
            throw error;
        }
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_2.InjectModel)(user_entity_1.User.name)),
    __param(1, (0, common_1.Inject)('UsersRepositoryInterface')),
    __metadata("design:paramtypes", [mongoose_1.Model, Object, user_roles_service_1.UserRolesService])
], UsersService);
//# sourceMappingURL=users.service.js.map