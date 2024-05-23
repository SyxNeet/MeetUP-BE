import { Tour } from "@modules/tours/entities/tour.entity";
import { ResTourByTravelType } from "./res.search.dto";
export declare class ResTourById extends ResTourByTravelType {
    google_map_url: string;
    trip_advisor_url: string;
    extra_service: string;
    schedules: any;
    prices: any;
    video: string;
    highlight: string[];
    tags: string[];
    QandA: any[];
    infoOther: any[];
    description: any[];
    constructor(tour: Tour, lang: string, default_lang: string, other: any);
}
