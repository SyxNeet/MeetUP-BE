import { IdMongodb } from "@modules/shared/types/common.type";
import { Tour } from "@modules/tours/entities/tour.entity";
import { ResTourByTravelType } from "./res.search.dto";

export class ResTourById extends ResTourByTravelType {

    google_map_url: string
    trip_advisor_url: string
    extra_service: string
    schedules: any
    prices: any
    video: string
    highlight: string[]
    tags: string[]
    QandA: any[]
    infoOther: any[]
    description: any[]

    constructor(tour: Tour, lang: string, default_lang: string, other: any) {
        super(tour, lang, default_lang);
        let content_detail_lang : any = {};
        if (lang == default_lang) {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : {};
        } else {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : tour?.content[`${default_lang}`];
        }
        this.highlight = content_detail_lang.highlight;
        this.QandA = content_detail_lang.QandA;
        this.infoOther = content_detail_lang.infoOther;
        this.description = content_detail_lang.description;

        if (other?.schedule_beforce) {
            this.schedules = other?.schedule_beforce.map((i: any) => {
                const content_detail_schedules = i.toJSON();
                let content_detail_lang: any = {};
                if (lang == default_lang) {
                    content_detail_lang = content_detail_schedules?.content.hasOwnProperty(`${lang}`) ? content_detail_schedules?.content[`${lang}`] : {};
                } else {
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
                }
            })
        }

        if (other?.price_before) {
            this.prices = other?.price_before.map((i: any) => {
                const content_detail_price = i.toJSON();
                let content_detail_price_lang: any = {};
                if (lang == default_lang) {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : {};
                } else {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : content_detail_price?.content[`${default_lang}`];
                }
                return {
                    id: i?.id,
                    name: content_detail_price_lang?.name,
                    price: i?.price,
                }
            })
        }
        this.video = tour.video
        this.google_map_url = tour.google_map_url
        this.trip_advisor_url = tour.trip_advisor_url
    }
}
