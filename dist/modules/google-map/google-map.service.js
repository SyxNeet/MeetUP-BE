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
exports.GoogleMapService = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const rxjs_1 = require("rxjs");
const res_map_dto_1 = require("./dto/res.map.dto");
const tours_service_1 = require("../tours/tours.service");
const cache_manager_1 = require("@nestjs/cache-manager");
const nestjs_rabbitmq_1 = require("@golevelup/nestjs-rabbitmq");
const apify_client_1 = require("apify-client");
let GoogleMapService = class GoogleMapService {
    constructor(httpService, configService, tour_repository, tourService, cacheService) {
        this.httpService = httpService;
        this.configService = configService;
        this.tour_repository = tour_repository;
        this.tourService = tourService;
        this.cacheService = cacheService;
        const token = this.configService.get('Apify_Client_Token_NEW');
        if (!token) {
            throw new Error('Apify Token is missing in .env file');
        }
        this.client = new apify_client_1.ApifyClient({ token });
    }
    async placesSearchGoogleText(textQuery) {
        if (textQuery) {
            const GOOGLE_MAP_API_KEY = this.configService.get("GOOGLE_MAP_API_KEY");
            const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.post(`https://places.googleapis.com/v1/places:searchText`, {
                "textQuery": textQuery,
                "pageSize": 5
            }, {
                headers: {
                    "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.types,places.websiteUri,places.location",
                    "X-Goog-Api-Key": GOOGLE_MAP_API_KEY,
                }
            }));
            console.log('data-places', data);
            if (data?.places) {
                return data?.places;
            }
            else {
                return [];
            }
        }
        else {
            return [];
        }
    }
    async getReviewGoogleByPlaceId(id) {
        if (id) {
            const GOOGLE_MAP_API_KEY = this.configService.get("GOOGLE_MAP_API_KEY");
            const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`https://places.googleapis.com/v1/places/` + id, {
                headers: {
                    "X-Goog-FieldMask": "formattedAddress,displayName,reviews,rating,userRatingCount",
                    "X-Goog-Api-Key": GOOGLE_MAP_API_KEY,
                }
            }));
            if (data) {
                return data;
            }
            else {
                return {};
            }
        }
        else {
            return {};
        }
    }
    async placesSearchText(textQuery) {
        if (textQuery) {
            const { data } = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`http://api.map4d.vn/sdk/autosuggest?text=${textQuery}&key=1c8b8ea60fc92113256a95dd0ba9702f`));
            if (data?.code === "ok") {
                return data?.result.map(item => new res_map_dto_1.ResMapPlaceList(item));
            }
            else {
                return [];
            }
        }
        else {
            return [];
        }
    }
    async handleGoogleReview(msg) {
        try {
            const infoTour = await this.tour_repository.findOneById(msg);
            if (infoTour?.widget_url) {
                const input = {
                    "language": "en",
                    "maxReviews": 100,
                    "personalData": true,
                    "startUrls": [
                        {
                            "url": infoTour?.widget_url
                        }
                    ]
                };
                const run = await this.client.actor("Xb8osYTtOjlsgI6k9").call(input);
                if (run?.defaultDatasetId) {
                    await this.tour_repository.update(infoTour?._id, {
                        google_review_data: {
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
            const Apify_Client_Token = await this.configService.get("Apify_Client_Token_NEW");
            const infoTripadvisor = await this.tour_repository.findOneById(id);
            if (infoTripadvisor?.google_review_data?.defaultDatasetId) {
                const dataCache = await this.cacheService.get(`tour-google-review-${id}-${infoTripadvisor?.google_review_data?.defaultDatasetId}`);
                if (dataCache) {
                    return dataCache;
                }
                else {
                    const { data } = await this.httpService.axiosRef.get(`https://api.apify.com/v2/datasets/${infoTripadvisor?.google_review_data?.defaultDatasetId}/items?token=${Apify_Client_Token}`);
                    if (data) {
                        await this.cacheService.set(`tour-google-review-${id}-${infoTripadvisor?.google_review_data?.defaultDatasetId}`, data, 30 * 24 * 60 * 60 * 1000);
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
exports.GoogleMapService = GoogleMapService;
__decorate([
    (0, nestjs_rabbitmq_1.RabbitSubscribe)({
        exchange: 'tour',
        routingKey: 'google-map-review',
        queue: 'tour-google-map-review',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], GoogleMapService.prototype, "handleGoogleReview", null);
exports.GoogleMapService = GoogleMapService = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, common_1.Inject)('ToursRepositoryInterface')),
    __param(4, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [axios_1.HttpService,
        config_1.ConfigService, Object, tours_service_1.ToursService,
        cache_manager_1.Cache])
], GoogleMapService);
//# sourceMappingURL=google-map.service.js.map