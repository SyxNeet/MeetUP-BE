import { IdMongodb } from "@modules/shared/types/common.type";
import { Tour } from "@modules/tours/entities/tour.entity";
import { Lang } from "@modules/langs/entities/lang.entity";
import { ImageDtoType } from "@modules/shared/dto/image.dto";

export class ResTourById {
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
    images: any[];
    weather: any;
    shortVideo: any[];
    travel_type: any[];
    cat: any;
    rate: number;
    google_map_url: Record<string, any>
    trip_advisor_url: string
    extra_service: string
    schedules: any
    video: string
    highlight: string[]
    tags: string[]
    QandA: any[]
    infoOther: any[]
    description: any[]
    subtitle: any[]
    lang: any
    overview: any
    prices: any
    included: object[]
    symbol: string
    countReview: number
    price: number
    salePrice: number
    bookmark: boolean
    video_url: string

    constructor(tour: Tour, lang: string, default_lang: string, other: any) {
        const { curency, weather, bookmark } = other
        this.bookmark = bookmark ? bookmark : false
        const transfer = (curency?.transfer ? curency?.transfer : 1)
        this.id = tour._id;
        let content_detail_lang: any = {};
        if (lang == default_lang) {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : {};
        } else {
            content_detail_lang = tour?.content.hasOwnProperty(`${lang}`) ? tour?.content[`${lang}`] : tour?.content[`${default_lang}`];
        }
        this.name = content_detail_lang?.name;
        this.created_at = tour.created_at;
        this.updated_at = tour.updated_at;
        this.max_client = tour.max_client;
        this.min_client = tour.min_client;
        this.numberOfDays = tour.numberOfDays;
        this.numberOfNights = tour.numberOfNights;
        this.description = content_detail_lang.description
        this.location_go = tour?.location_go.map((item: any) => ({
            name: item.displayName,
            formatted_address: item.formatted_address,
            lat: item?.geometry?.location?.lat,
            lng: item?.geometry?.location?.lng,
            price: item?.price || 0,
            price_convert: (item?.price || 0) * transfer
        }));
        this.destination = {
            name: tour?.destination.displayName,
            formatted_address: tour?.destination.formatted_address,
            lat: tour?.destination?.geometry?.location?.lat,
            lng: tour?.destination?.geometry?.location?.lng,
        };
        this.weather = weather?.current
        this.images = tour.images.map((item: any) => {
            return {
                preview: item?.storage?.domain + item?.path,
                type: item?.type
            }
        });
        this.shortVideo = tour.shortVideo.map((item: any) => {
            return {
                preview: item?.storage?.domain + item?.path,
                type: item?.type,
                thumnail: tour?.images ? new ImageDtoType(tour?.images[0]) : null,
            }
        });
        // this.shortVideo = [
        //     {
        //         id: 1,
        //         preview: 'http://sample.vodobox.net/skate_phantom_flex_4k/skate_phantom_flex_4k.m3u8',
        //         image:
        //             'https://vnpay.vn/s1/statics.vnpay.vn/2023/11/0chuyxig1f1698812283872.jpg',
        //     },
        //     {
        //         id: 2,
        //         preview: 'http://sample.vodobox.net/skate_phantom_flex_4k/skate_phantom_flex_4k.m3u8',
        //         image:
        //             'https://gcs.tripi.vn/public-tripi/tripi-feed/img/474068mXu/anh-dep-cau-vang-da-nang-viet-nam_055418993.jpg',
        //     },
        //     {
        //         id: 3,
        //         preview: 'http://content.jwplatform.com/manifests/vM7nH0Kl.m3u8',
        //         image:
        //             'https://i.pinimg.com/originals/f8/91/18/f891189c726008ba110868ed1e1fabcf.jpg',
        //     },
        //     {
        //         id: 4,
        //         preview: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
        //         image:
        //             'https://amia.vn/wp-content/uploads/2017/09/tranh-phong-canh-vinh-ha-long-989-718x380.jpg',
        //     },
        //     {
        //         id: 5,
        //         preview: 'http://content.jwplatform.com/manifests/vM7nH0Kl.m3u8',
        //         image:
        //             'https://bizweb.dktcdn.net/100/438/408/files/phong-canh-dep-o-viet-nam-yody-vn-13.jpg?v=1697610777516',
        //     },
        //     {
        //         id: 6,
        //         preview: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
        //         image:
        //             'https://cdn.pixabay.com/photo/2017/11/28/13/07/sunset-2983614_640.jpg',
        //     },
        //     {
        //         id: 7,
        //         preview: 'http://content.jwplatform.com/manifests/vM7nH0Kl.m3u8',
        //         image:
        //             'https://cellphones.com.vn/sforum/wp-content/uploads/2023/10/canh-dep-49.jpg',
        //     },
        //     {
        //         id: 8,
        //         preview: 'https://bitdash-a.akamaihd.net/content/sintel/hls/playlist.m3u8',
        //         image:
        //             'https://vnpay.vn/s1/statics.vnpay.vn/2023/11/0chuyxig1f1698812283872.jpg',
        //     },
        // ]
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
                    content: content_detail_lang?.description,
                    description: content_detail_lang?.description,
                    activities: content_detail_lang?.activities,
                    time: content_detail_lang?.time,
                    transport: content_detail_schedules?.transport,
                    images: content_detail_schedules?.images ? content_detail_schedules?.images.map(item => new ImageDtoType(item)) : [],
                    accommodation: { name: content_detail_schedules?.hotel?.displayName, address: content_detail_schedules?.hotel?.formatted_address },
                }
            })
        }
        let minPrice = 0;
        let isGroupPrice: boolean = false;
        if (other?.price_before) {
            this.prices = other?.price_before.map((i: any) => {
                const content_detail_price = i.toJSON();
                let content_detail_price_lang: any = {};
                if (lang == default_lang) {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : {};
                } else {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : content_detail_price?.content[`${default_lang}`];
                }
                if (minPrice == 0 || i?.price < minPrice) {
                    minPrice = i?.price;
                }
                if (isGroupPrice != true && i?.children) {
                    isGroupPrice = true
                }
                return {
                    id: i?.id,
                    name: content_detail_price_lang?.name,
                    price: i?.price,
                    price_convert: i?.price * transfer,
                    children: i?.children ? i?.children.map(ik => ({
                        number: ik.number,
                        price: ik.price,
                        price_convert: ik?.price * transfer,
                    })) : [],
                }
            })
        }

        if (other?.service_before) {
            this.extra_service = other?.service_before.map((i: any) => {
                const content_detail_service = i.toJSON();
                let content_detail_service_lang: any = {};
                if (lang == default_lang) {
                    content_detail_service_lang = content_detail_service?.content.hasOwnProperty(`${lang}`) ? content_detail_service?.content[`${lang}`] : {};
                } else {
                    content_detail_service_lang = content_detail_service?.content.hasOwnProperty(`${lang}`) ? content_detail_service?.content[`${lang}`] : content_detail_service?.content[`${default_lang}`];
                }
                return {
                    id: i?.id,
                    name: content_detail_service_lang?.name,
                    unit: content_detail_service_lang?.unit,
                    price: i?.price,
                    price_convert: i?.price * transfer,
                }
            })
        }
        this.video = tour.video
        this.video_url = tour.video_url
        this.google_map_url = tour.google_map_url
        this.trip_advisor_url = tour.trip_advisor_url
        this.subtitle = []

        // this.subtitle = [
        // {
        //     title: "Discount 10%",
        //     type: "discount",
        //     color: "#51C293"
        // }, {
        //     title: "Price varies by group size",
        //     type: "price_varies",
        //     color: "#51C293"
        // }]


        this.overview = {
            pick_up: tour?.location_go.map((item: any) => item.displayName),
            group_size: {
                min: tour?.min_client,
                max: tour?.max_client,
            },
            travel_type: tour?.travel_type ? tour.travel_type.map((item: any) => item?.name) : [],
            lang: []
        }
        this.lang = []

        if (tour?.accept_cancel == true && tour?.cancel_before_day > 0) {
            this.subtitle.push({
                title: `Cancel up to ${tour?.cancel_before_day * 24} hours in advance for a full refund`,
                type: "accept_cancel",
                color: "#51C293"
            })
        }
        // if (isGroupPrice == true) {
        //     this.overview.lang.push({
        //         title: "Price varies by group size",
        //         type: "price_varies",
        //         color: "#51C293"
        //     })
        // }
        tour.langs.map((item: any) => {
            this.overview.lang.push({
                name: item.name,
                slug: item.slug
            })
            this.lang.push({
                name: item.name,
                slug: item.slug
            })
            this.subtitle.push({
                title: item.name + " tour guide",
                type: "extension",
            })
        })
        this.included = [];
        tour?.utilitiesIncluded && tour.utilitiesIncluded.map(item => {
            this.included.push({
                type: "utilitiesIncluded",
                item: item
            })
        })
        content_detail_lang?.utilitiesIncluded_input && content_detail_lang?.utilitiesIncluded_input.map(item => {
            this.included.push({
                type: "utilitiesIncluded",
                item: item
            })
        })
        tour?.exclusionUtility && tour.exclusionUtility.map(item => {
            this.included.push({
                type: "exclusionUtility",
                item: item
            })
        })
        content_detail_lang?.exclusionUtility_input && content_detail_lang?.exclusionUtility_input.map(item => {
            this.included.push({
                type: "exclusionUtility",
                item: item
            })
        })

        this.rate = tour?.rate ? tour?.rate : 5;
        this.countReview = tour?.countReview ? tour?.countReview : 0;
        this.price = minPrice * transfer;
        this.symbol = curency?.symbol ? curency?.symbol : "$"
    }
}
