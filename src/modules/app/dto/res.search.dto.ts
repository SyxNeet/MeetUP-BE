import { ImageDtoType } from "@modules/shared/dto/image.dto";
import { IdMongodb } from "@modules/shared/types/common.type";
import { Tour } from "@modules/shared/entities/tour.entity";

export class ResTourStyleList {
    id: IdMongodb;
    name: string;
    created_at: Date;
    updated_at: Date;
    location_go: any;
    destination: any;
    max_client: number;
    min_client: number;
    numberOfDays: number;
    numberOfNights: number;
    lang: string[];
    images: any[];
    weather: any;
    shortVideo: any[];
    travel_type: any[];
    cat: any;
    rate: number;
    countReview: number;
    price: number;
    salePrice: number;
    symbol: string;
    bookmark: boolean;
    gift: object[];
    subtitle: object[];
    slug: string;

    constructor(tour: Tour, lang: string, default_lang: string, extend: any) {

        const { curency, price, bookmark, gift, content } = extend
        const transfer = (curency?.transfer ? curency?.transfer : 1)
        const itemPrice = price ? price : 0
        this.bookmark = bookmark ? bookmark : false
        this.id = tour._id;
        let content_detail_lang: any = {};
        if (lang == default_lang) {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : {};
        } else {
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
        this.location_go = tour?.location_go.map((item: any) => ({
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
        this.weather = extend?.weather?.current
        this.images = tour.images.map((item: any) => new ImageDtoType(item));
        this.shortVideo = tour.shortVideo.map((item: any) => {
            return {
                preview: item?.storage?.domain + item?.path,
                type: item?.type
            }
        });
        this.travel_type = tour.travel_type.map((item: any) => {
            return {
                name: item?.name,
                id: item?.id
            }
        });
        if (tour?.travel_type.hasOwnProperty(`0`)) {
            this.cat = {
                name: tour?.travel_type[0]?.name,
                id: tour?.travel_type[0]?.id
            }
        }
        this.rate = tour?.rate ? tour?.rate : 5;
        this.countReview = tour?.countReview ? tour?.countReview : 0;
        this.price = itemPrice * transfer;
        this.symbol = curency?.symbol ? curency?.symbol : "$"
        this.gift = gift
        this.subtitle = []
        if (tour?.accept_cancel == true && tour?.cancel_before_day > 0) {
            this.subtitle.push({
                title: `Cancel up to ${tour?.cancel_before_day * 24} hours in advance for a full refund`,
                type: "accept_cancel",
                color: "#51C293"
            })
        }
        tour.langs.map((item: any) => {
            this.subtitle.push({
                title: item.name + " tour guide",
                type: "extension",
            })
        })
        // this.salePrice = 400;
    }
}
