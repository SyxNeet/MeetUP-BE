"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResTourById = void 0;
const openapi = require("@nestjs/swagger");
const image_dto_1 = require("../../shared/dto/image.dto");
class ResTourById {
    constructor(tour, lang, default_lang, other) {
        const { curency, weather, bookmark, isFirstDeal, content } = other;
        this.bookmark = bookmark ? bookmark : false;
        const transfer = (curency?.transfer ? curency?.transfer : 1);
        this.id = tour._id;
        let content_detail_lang = {};
        if (lang == default_lang) {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : {};
        }
        else {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : tour?.content[`${default_lang}`];
        }
        this.created_at = tour?.created_at;
        this.updated_at = tour?.updated_at;
        this.max_client = 1000;
        this.min_client = tour?.min_client;
        this.numberOfDays = tour?.numberOfDays;
        this.numberOfNights = tour?.numberOfNights;
        this.location_go = tour?.location_go.map((item) => ({
            name: item?.displayName,
            formatted_address: item?.formatted_address,
            lat: item?.geometry?.location?.lat,
            lng: item?.geometry?.location?.lng,
            price: item?.price || 0,
            price_convert: (item?.price || 0) * transfer
        }));
        this.destination = {
            name: tour?.destination?.displayName,
            formatted_address: tour?.destination?.formatted_address,
            lat: tour?.destination?.geometry?.location?.lat,
            lng: tour?.destination?.geometry?.location?.lng,
        };
        this.weather = weather?.current;
        this.images = tour.images.map((item) => {
            return {
                preview: item?.storage?.domain + item?.path,
                type: item?.type
            };
        });
        this.shortVideo = tour.shortVideo.map((item) => {
            return {
                preview: item?.storage?.domain + item?.path,
                type: item?.type,
                thumnail: tour?.images ? new image_dto_1.ImageDtoType(tour?.images[0]) : null,
            };
        });
        this.travel_type = tour.travel_type.map((item) => {
            return {
                name: item?.name,
                id: item?.id,
                is_discount: item?.is_discount,
            };
        });
        if (tour?.travel_type.hasOwnProperty(`0`)) {
            this.cat = {
                name: tour?.travel_type[0]?.name,
                id: tour?.travel_type[0]?.id
            };
        }
        this.name = content?.name ? content?.name : content_detail_lang?.name;
        this.highlight = content?.highlight ? content?.highlight : content_detail_lang.highlight;
        this.QandA = content?.QandA ? content?.QandA : content_detail_lang.QandA;
        this.description = content?.description ? content?.description : content_detail_lang.description;
        this.infoOther = tour.infoOther;
        if (other?.schedule_beforce) {
            this.schedules = other?.schedule_beforce.map((i) => {
                const content_detail_schedules = i.toJSON();
                let content_detail_lang = {};
                if (lang == default_lang) {
                    content_detail_lang = content_detail_schedules?.content.hasOwnProperty(`${lang}`) ? content_detail_schedules?.content[`${lang}`] : {};
                }
                else {
                    content_detail_lang = content_detail_schedules?.content.hasOwnProperty(`${lang}`) ? content_detail_schedules?.content[`${lang}`] : content_detail_schedules?.content[`${default_lang}`];
                }
                return {
                    id: content_detail_schedules?.id,
                    name: content_detail_lang?.name,
                    content: content_detail_lang?.description,
                    description: content_detail_lang?.description,
                    activities: content_detail_lang?.activities,
                    time: content_detail_lang?.time,
                    food: content_detail_lang?.food,
                    transport: content_detail_schedules?.transport,
                    images: content_detail_schedules?.images ? content_detail_schedules?.images.map(item => new image_dto_1.ImageDtoType(item)) : [],
                    accommodation: { name: content_detail_schedules?.hotel?.displayName, address: content_detail_schedules?.hotel?.formatted_address },
                };
            });
        }
        let isGroupPrice = false;
        if (other?.price_before) {
            this.prices = other?.price_before.map((i) => {
                const content_detail_price = i.toJSON();
                let content_detail_price_lang = {};
                if (lang == default_lang) {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : {};
                }
                else {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : content_detail_price?.content[`${default_lang}`];
                }
                if (isGroupPrice != true && i?.children) {
                    isGroupPrice = true;
                }
                return {
                    id: i?.id,
                    name: content_detail_price_lang?.name,
                    price: i?.price,
                    price_convert: i?.price * transfer,
                    children: i?.children ? i?.children.map(ik => ({
                        number: ik?.number,
                        price: ik?.price,
                        price_convert: ik?.price * transfer,
                    })) : [],
                };
            });
        }
        if (other?.service_before) {
            this.extra_service = other?.service_before.map((i) => {
                const content_detail_service = i.toJSON();
                let content_detail_service_lang = {};
                if (lang == default_lang) {
                    content_detail_service_lang = content_detail_service?.content.hasOwnProperty(`${lang}`) ? content_detail_service?.content[`${lang}`] : {};
                }
                else {
                    content_detail_service_lang = content_detail_service?.content.hasOwnProperty(`${lang}`) ? content_detail_service?.content[`${lang}`] : content_detail_service?.content[`${default_lang}`];
                }
                return {
                    id: i?.id,
                    name: content_detail_service_lang?.name,
                    unit: content_detail_service_lang?.unit,
                    price: i?.price,
                    price_convert: i?.price * transfer,
                };
            });
        }
        this.video = tour?.video;
        this.video_url = tour?.video_url;
        this.google_map_url = tour?.google_map_url;
        this.trip_advisor_url = tour?.trip_advisor_url;
        this.widget_url = tour?.widget_url;
        this.subtitle = [];
        this.overview = {
            pick_up: tour?.location_go.map((item) => item?.displayName),
            group_size: {
                min: tour?.min_client,
                max: tour?.max_client,
            },
            travel_type: tour?.travel_type ? tour?.travel_type.map((item) => item?.name) : [],
            lang: []
        };
        this.lang = [];
        if (tour?.accept_cancel == true && tour?.cancel_before_day > 0) {
            this.subtitle.push({
                title: `Cancel up to ${tour?.cancel_before_day * 24} hours in advance for a full refund`,
                type: "accept_cancel",
                color: "#51C293"
            });
        }
        tour.langs.map((item) => {
            this.overview.lang.push({
                name: item?.name,
                slug: item?.slug
            });
            this.lang.push({
                name: item?.name,
                slug: item?.slug
            });
            this.subtitle.push({
                title: item?.name + " tour guide",
                type: "extension",
            });
        });
        this.included = [];
        tour?.utilitiesIncluded && tour?.utilitiesIncluded.map(item => {
            this.included.push({
                type: "utilitiesIncluded",
                item: item
            });
        });
        content_detail_lang?.utilitiesIncluded_input && content_detail_lang?.utilitiesIncluded_input.map(item => {
            this.included.push({
                type: "utilitiesIncluded",
                item: item
            });
        });
        tour?.exclusionUtility && tour?.exclusionUtility.map(item => {
            this.included.push({
                type: "exclusionUtility",
                item: item
            });
        });
        content_detail_lang?.exclusionUtility_input && content_detail_lang?.exclusionUtility_input.map(item => {
            this.included.push({
                type: "exclusionUtility",
                item: item
            });
        });
        this.rate = tour?.rate ? tour?.rate : 5;
        this.countReview = tour?.countReview ? tour?.countReview : 0;
        this.price = tour?.price * transfer;
        this.symbol = curency?.symbol ? curency?.symbol : "$";
        const checkIsExist = this.travel_type.find((element) => element?.is_discount == false);
        if (!checkIsExist && other?.isFirstDeal == true) {
            this.isDiscount = true;
        }
        else {
            this.isDiscount = false;
        }
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Object }, name: { required: true, type: () => String }, created_at: { required: true, type: () => Date }, updated_at: { required: true, type: () => Date }, location_go: { required: true, type: () => Object }, destination: { required: true, type: () => Object }, max_client: { required: true, type: () => Number }, min_client: { required: true, type: () => Number }, numberOfDays: { required: true, type: () => Number }, numberOfNights: { required: true, type: () => Number }, images: { required: true, type: () => [Object] }, weather: { required: true, type: () => Object }, shortVideo: { required: true, type: () => [Object] }, travel_type: { required: true, type: () => [Object] }, cat: { required: true, type: () => Object }, rate: { required: true, type: () => Number }, google_map_url: { required: true, type: () => Object }, trip_advisor_url: { required: true, type: () => String }, extra_service: { required: true, type: () => String }, schedules: { required: true, type: () => Object }, video: { required: true, type: () => String }, highlight: { required: true, type: () => [String] }, tags: { required: true, type: () => [String] }, QandA: { required: true, type: () => [Object] }, infoOther: { required: true, type: () => Object }, description: { required: true, type: () => [Object] }, subtitle: { required: true, type: () => [Object] }, lang: { required: true, type: () => Object }, overview: { required: true, type: () => Object }, prices: { required: true, type: () => Object }, included: { required: true, type: () => [Object] }, symbol: { required: true, type: () => String }, countReview: { required: true, type: () => Number }, price: { required: true, type: () => Number }, salePrice: { required: true, type: () => Number }, bookmark: { required: true, type: () => Boolean }, video_url: { required: true, type: () => String }, isDiscount: { required: true, type: () => Boolean }, widget_url: { required: true, type: () => String } };
    }
}
exports.ResTourById = ResTourById;
//# sourceMappingURL=res.tour-detai.dto.js.map