"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResTourByTravelType = void 0;
const openapi = require("@nestjs/swagger");
class ResTourByTravelType {
    constructor(tour, lang, default_lang) {
        this.id = tour._id;
        let content_detail_lang = {};
        if (lang == default_lang) {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : {};
        }
        else {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : tour?.content[`${default_lang}`];
        }
        this.name = content_detail_lang?.name;
        this.created_at = tour.created_at;
        this.updated_at = tour.updated_at;
        this.max_client = tour.max_client;
        this.min_client = tour.min_client;
        this.numberOfDays = tour.numberOfDays;
        this.numberOfNights = tour.numberOfNights;
        this.lang = tour.lang;
        this.location_go = tour?.location_go.map((item) => ({
            name: item.displayName,
            formatted_address: item.formatted_address,
            lat: item?.geometry?.location?.lat,
            lng: item?.geometry?.location?.lng,
        }));
        this.destination = {
            name: tour?.destination.displayName,
            formatted_address: tour?.destination.formatted_address,
            lat: tour?.destination?.geometry?.location?.lat,
            lng: tour?.destination?.geometry?.location?.lng,
        };
        this.weather = {
            temperature: "30",
            main: "Rain",
            "description": "light rain",
            "icon": "10d"
        };
        this.images = tour.images.map((item) => {
            return {
                preview: item?.storage?.domain + item?.path,
                type: item?.type
            };
        });
        this.shortVideo = tour.shortVideo.map((item) => {
            return {
                preview: item?.storage?.domain + item?.path,
                type: item?.type
            };
        });
        this.travel_type = tour.travel_type.map((item) => {
            return {
                name: item?.name,
                id: item?.id
            };
        });
        if (tour?.travel_type.hasOwnProperty(`0`)) {
            this.cat = {
                name: tour?.travel_type[0]?.name,
                id: tour?.travel_type[0]?.id
            };
        }
        this.rate = 4;
        this.price = 500;
        this.salePrice = 400;
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Object }, name: { required: true, type: () => String }, created_at: { required: true, type: () => Date }, updated_at: { required: true, type: () => Date }, location_go: { required: true, type: () => Object }, destination: { required: true, type: () => Object }, max_client: { required: true, type: () => Number }, min_client: { required: true, type: () => Number }, numberOfDays: { required: true, type: () => Number }, numberOfNights: { required: true, type: () => Number }, lang: { required: true, type: () => [String] }, images: { required: true, type: () => [Object] }, weather: { required: true, type: () => Object }, shortVideo: { required: true, type: () => [Object] }, travel_type: { required: true, type: () => [Object] }, cat: { required: true, type: () => Object }, rate: { required: true, type: () => Number }, price: { required: true, type: () => Number }, salePrice: { required: true, type: () => Number } };
    }
}
exports.ResTourByTravelType = ResTourByTravelType;
//# sourceMappingURL=res.search.dto.js.map