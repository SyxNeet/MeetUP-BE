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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleMapService = void 0;
const axios_1 = require("@nestjs/axios");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const rxjs_1 = require("rxjs");
const res_map_dto_1 = require("./dto/res.map.dto");
let GoogleMapService = class GoogleMapService {
    constructor(httpService, config_service) {
        this.httpService = httpService;
        this.config_service = config_service;
    }
    async placesSearchGoogleText(textQuery) {
        if (textQuery) {
            const GOOGLE_MAP_API_KEY = this.config_service.get("GOOGLE_MAP_API_KEY");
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
            const GOOGLE_MAP_API_KEY = this.config_service.get("GOOGLE_MAP_API_KEY");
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
};
exports.GoogleMapService = GoogleMapService;
exports.GoogleMapService = GoogleMapService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService,
        config_1.ConfigService])
], GoogleMapService);
//# sourceMappingURL=google-map.service.js.map