"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResTourById = void 0;
const openapi = require("@nestjs/swagger");
const res_search_dto_1 = require("./res.search.dto");
class ResTourById extends res_search_dto_1.ResTourByTravelType {
    constructor(tour, lang, default_lang, other) {
        super(tour, lang, default_lang);
        let content_detail_lang = {};
        if (lang == default_lang) {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : {};
        }
        else {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : tour?.content[`${default_lang}`];
        }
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
                    images: content_detail_schedules?.images,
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
    }
    static _OPENAPI_METADATA_FACTORY() {
        return { google_map_url: { required: true, type: () => String }, trip_advisor_url: { required: true, type: () => String }, extra_service: { required: true, type: () => String }, schedules: { required: true, type: () => Object }, prices: { required: true, type: () => Object }, video: { required: true, type: () => String }, highlight: { required: true, type: () => [String] }, tags: { required: true, type: () => [String] }, QandA: { required: true, type: () => [Object] }, infoOther: { required: true, type: () => [Object] }, description: { required: true, type: () => [Object] } };
    }
}
exports.ResTourById = ResTourById;
//# sourceMappingURL=res.tour-detai.dto.js.map