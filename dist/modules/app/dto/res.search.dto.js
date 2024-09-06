"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResTourStyleList = void 0;
const openapi = require("@nestjs/swagger");
const image_dto_1 = require("../../shared/dto/image.dto");
class ResTourStyleList {
    constructor(tour, lang, default_lang, extend) {
        const { curency, price, bookmark, gift, content } = extend;
        const transfer = (curency?.transfer ? curency?.transfer : 1);
        const itemPrice = price ? price : 0;
        this.bookmark = bookmark ? bookmark : false;
        this.id = tour._id;
        let content_detail_lang = {};
        if (lang == default_lang) {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : {};
        }
        else {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : tour?.content[`${default_lang}`];
        }
        this.name = content?.name ? content?.name : content_detail_lang?.name;
        this.slug = tour.slug;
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
            price: item?.price ? item?.price : 0,
            price_convert: (item?.price || 0) * transfer
        }));
        this.destination = {
            name: tour?.destination?.displayName,
            formatted_address: tour?.destination?.formatted_address,
            lat: tour?.destination?.geometry?.location?.lat,
            lng: tour?.destination?.geometry?.location?.lng,
        };
        this.weather = extend?.weather?.current;
        this.images = tour.images.map((item) => new image_dto_1.ImageDtoType(item));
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
        this.rate = tour?.rate ? tour?.rate : 5;
        this.countReview = tour?.countReview ? tour?.countReview : 0;
        this.price = itemPrice * transfer;
        this.symbol = curency?.symbol ? curency?.symbol : "$";
        this.gift = gift;
        this.subtitle = [];
        if (tour?.accept_cancel == true && tour?.cancel_before_day > 0) {
            this.subtitle.push({
                title: `Cancel up to ${tour?.cancel_before_day * 24} hours in advance for a full refund`,
                type: "accept_cancel",
                color: "#51C293"
            });
        }
        tour.langs.map((item) => {
            this.subtitle.push({
                title: item.name + " tour guide",
                type: "extension",
            });
        });
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Object }, name: { required: true, type: () => String }, created_at: { required: true, type: () => Date }, updated_at: { required: true, type: () => Date }, location_go: { required: true, type: () => Object }, destination: { required: true, type: () => Object }, max_client: { required: true, type: () => Number }, min_client: { required: true, type: () => Number }, numberOfDays: { required: true, type: () => Number }, numberOfNights: { required: true, type: () => Number }, lang: { required: true, type: () => [String] }, images: { required: true, type: () => [Object] }, weather: { required: true, type: () => Object }, shortVideo: { required: true, type: () => [Object] }, travel_type: { required: true, type: () => [Object] }, cat: { required: true, type: () => Object }, rate: { required: true, type: () => Number }, countReview: { required: true, type: () => Number }, price: { required: true, type: () => Number }, salePrice: { required: true, type: () => Number }, symbol: { required: true, type: () => String }, bookmark: { required: true, type: () => Boolean }, gift: { required: true, type: () => [Object] }, subtitle: { required: true, type: () => [Object] }, slug: { required: true, type: () => String } };
    }
}
exports.ResTourStyleList = ResTourStyleList;
//# sourceMappingURL=res.search.dto.js.map