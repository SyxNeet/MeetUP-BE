import { IdMongodb } from "@modules/shared/types/common.type";
import { Tour } from "@modules/tours/entities/tour.entity";

export class ResTourByTravelType {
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
    price: number;
    salePrice: number;

    constructor(tour: Tour, lang: string, default_lang: string) {
        
        this.id = tour._id;
        let content_detail_lang : any = {};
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
        this.lang = tour.lang;
        this.location_go = tour?.location_go.map((item: any) => ({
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
        }
        this.images = tour.images.map((item: any) => {
            return {
                preview: item?.storage?.domain + item?.path,
                type: item?.type
            }
        });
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
        if(tour?.travel_type.hasOwnProperty(`0`)){
            this.cat = {
                name: tour?.travel_type[0]?.name,
                id: tour?.travel_type[0]?.id
            }
        }
        this.rate = 4;
        this.price = 500;
        this.salePrice = 400;
    }
}
