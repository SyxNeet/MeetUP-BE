"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResTourById = void 0;
const openapi = require("@nestjs/swagger");
const image_dto_1 = require("../../shared/dto/image.dto");
class ResTourById {
    constructor(tour, lang, default_lang, other) {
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
        this.highlight = content_detail_lang.highlight;
        this.QandA = content_detail_lang.QandA;
        this.infoOther = content_detail_lang.infoOther;
        this.description = content_detail_lang.description;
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
                    content: content_detail_lang?.content,
                    description: content_detail_lang?.description,
                    activities: content_detail_lang?.activities,
                    time: content_detail_lang?.time,
                    transport: content_detail_schedules?.transport,
                    images: content_detail_schedules?.images.map(item => new image_dto_1.ImageDtoType(item)),
                    accommodation: { name: content_detail_schedules?.hotel?.displayName, address: content_detail_schedules?.hotel?.formatted_address },
                };
            });
        }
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
                return {
                    id: i?.id,
                    name: content_detail_price_lang?.name,
                    price: i?.price,
                };
            });
        }
        this.video = tour.video;
        this.google_map_url = tour.google_map_url;
        this.trip_advisor_url = tour.trip_advisor_url;
        this.subtitle = [{
                title: "Cancel up to 24 hours in advance for a full refund",
                type: "accept_cancel",
                color: "#51C293"
            },
            {
                title: "Discount 10%",
                type: "discount",
                color: "#51C293"
            }, {
                title: "Price varies by group size",
                type: "price_varies",
                color: "#51C293"
            }, {
                title: "English tour guide",
                type: "extension",
            }, {
                title: "Vietnam tour guide",
                type: "extension",
            }];
        this.lang = tour.lang.map((item) => ({
            name: item.name,
            slug: item.slug
        }));
        this.overview = {
            pick_up: tour?.location_go.map((item) => item.displayName),
            group_size: {
                min: tour?.min_client,
                max: tour?.max_client,
            },
            travel_type: tour.travel_type.map((item) => item?.name),
            lang: tour.lang.map((item) => ({
                name: item.name,
                slug: item.slug
            }))
        };
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => Object }, name: { required: true, type: () => String }, created_at: { required: true, type: () => Date }, updated_at: { required: true, type: () => Date }, location_go: { required: true, type: () => Object }, destination: { required: true, type: () => Object }, max_client: { required: true, type: () => Number }, min_client: { required: true, type: () => Number }, numberOfDays: { required: true, type: () => Number }, numberOfNights: { required: true, type: () => Number }, images: { required: true, type: () => [Object] }, weather: { required: true, type: () => Object }, shortVideo: { required: true, type: () => [Object] }, travel_type: { required: true, type: () => [Object] }, cat: { required: true, type: () => Object }, rate: { required: true, type: () => Number }, price: { required: true, type: () => Number }, salePrice: { required: true, type: () => Number }, google_map_url: { required: true, type: () => String }, trip_advisor_url: { required: true, type: () => String }, extra_service: { required: true, type: () => String }, schedules: { required: true, type: () => Object }, video: { required: true, type: () => String }, highlight: { required: true, type: () => [String] }, tags: { required: true, type: () => [String] }, QandA: { required: true, type: () => [Object] }, infoOther: { required: true, type: () => [Object] }, description: { required: true, type: () => [Object] }, subtitle: { required: true, type: () => [Object] }, lang: { required: true, type: () => Object }, overview: { required: true, type: () => Object }, prices: { required: true, type: () => Object } };
    }
}
exports.ResTourById = ResTourById;
//# sourceMappingURL=res.tour-detai.dto.js.map