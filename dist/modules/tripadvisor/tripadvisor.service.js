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
exports.TripadvisorService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const nestjs_rabbitmq_1 = require("@golevelup/nestjs-rabbitmq");
const tours_service_1 = require("../tours/tours.service");
const config_1 = require("@nestjs/config");
const apify_client_1 = require("apify-client");
const cache_manager_1 = require("@nestjs/cache-manager");
let TripadvisorService = class TripadvisorService {
    constructor(tour_repository, httpService, tourService, configService, cacheService) {
        this.tour_repository = tour_repository;
        this.httpService = httpService;
        this.tourService = tourService;
        this.configService = configService;
        this.cacheService = cacheService;
        const token = this.configService.get('Apify_Client_Token');
        if (!token) {
            throw new Error('Apify Token is missing in .env file');
        }
        this.client = new apify_client_1.ApifyClient({ token });
    }
    async handleTripadvisor(msg) {
        console.log('msg', msg);
        try {
            const infoTripadvisor = await this.tour_repository.findOneById(msg);
            if (infoTripadvisor?.trip_advisor_url) {
                const input = {
                    "startUrls": [
                        {
                            "url": infoTripadvisor?.trip_advisor_url,
                            "method": "GET"
                        }
                    ],
                    "max_results": 100
                };
                const run = await this.client.actor("LdYxkaOc31nTqXDki").call(input);
                if (run?.defaultDatasetId) {
                    await this.tour_repository.update(infoTripadvisor?._id, {
                        trip_advisor_data: {
                            defaultDatasetId: run?.defaultDatasetId
                        }
                    });
                }
            }
        }
        catch (error) {
            console.log('error', error);
        }
    }
    async getReview(id) {
        try {
            const Apify_Client_Token = await this.configService.get("Apify_Client_Token");
            const infoTripadvisor = await this.tour_repository.findOneById(id);
            if (infoTripadvisor?.trip_advisor_data?.defaultDatasetId) {
                const dataCache = await this.cacheService.get(`tour-tripadvisor-${id}-${infoTripadvisor?.trip_advisor_data?.defaultDatasetId}`);
                if (dataCache) {
                    return dataCache;
                }
                else {
                    const { data } = await this.httpService.axiosRef.get(`https://api.apify.com/v2/datasets/${infoTripadvisor?.trip_advisor_data?.defaultDatasetId}/items?token=${Apify_Client_Token}`);
                    if (data) {
                        await this.cacheService.set(`tour-tripadvisor-${id}-${infoTripadvisor?.trip_advisor_data?.defaultDatasetId}`, data, 30 * 24 * 60 * 60 * 1000);
                        return data;
                    }
                    else {
                        return [];
                    }
                }
            }
            else {
                return [];
            }
        }
        catch (error) {
            console.log('error', error);
            return [];
        }
    }
};
exports.TripadvisorService = TripadvisorService;
__decorate([
    (0, nestjs_rabbitmq_1.RabbitSubscribe)({
        exchange: 'tour',
        routingKey: 'tripadvisor',
        queue: 'tour',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TripadvisorService.prototype, "handleTripadvisor", null);
exports.TripadvisorService = TripadvisorService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)('ToursRepositoryInterface')),
    __param(4, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object, axios_1.HttpService,
        tours_service_1.ToursService,
        config_1.ConfigService,
        cache_manager_1.Cache])
], TripadvisorService);
//# sourceMappingURL=tripadvisor.service.js.map