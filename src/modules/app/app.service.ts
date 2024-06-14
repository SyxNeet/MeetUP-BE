import { CurencyService } from '@modules/curency/curency.service';
import { LangService } from '@modules/langs/lang.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursReviewService } from '@modules/tour-reviews/tours-review.service';
import { TourScheduleService } from '@modules/tour-schedule/tour-schedule.service';
import { TourServiceService } from '@modules/tour-service/tour-service.service';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ToursService } from '@modules/tours/tours.service';
import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { I18nContext } from 'nestjs-i18n';
import { AppCreateOrderDto } from './dto/app-create-order.dto';
import { ResTourByTravelType } from './dto/res.search.dto';
import { ResTourById } from './dto/res.tour-detai.dto';
import { RelatedDto, SearchDto } from './dto/search.dto';
import { OrderService } from '@modules/orders/order.service';
import { uid } from 'uid';

@Injectable()
export class AppService {
    constructor(
        @Inject('ToursRepositoryInterface')
        private readonly main_repository: ToursRepositoryInterface,
        private tourService: ToursService,
        private readonly configService: ConfigService,
        private readonly schedule_service: TourScheduleService,
        private readonly price_service: TourPriceService,
        private readonly review_service: ToursReviewService,
        private readonly service_service: TourServiceService,
        private readonly curency_service: CurencyService,
        private readonly order_service: OrderService,
        private readonly lang_service: LangService,
        private readonly httpService: HttpService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,

    ) {
    }

    async getAppConfig() {
        const [curency, langs] = await Promise.all([
            await this.curency_service.getAll(),
            await this.lang_service.getAll()
        ])
        return {
            in_review: false,
            curency: curency.map(item => ({
                id: item?._id,
                slug: item?.slug,
                name: item?.name,
                is_default: item?.is_default,
                transfer: item?.transfer,
                buy: item?.buy,
                sell: item?.sell,
                icon: item?.icon,
                symbol: item?.symbol,
            })),
            langs: langs.map(item => ({
                id: item?._id,
                slug: item?.slug,
                name: item?.name,
                icon: item?.icon,
                is_default: item?.is_default,
            })),
        }
    }

    async getHome() {
        let data: any = [
            {
                id: 'menu',
                title: "",
                type: 'menu',
                style: 'menu-horizontal', // Vertical
                option: {
                    "show": 5
                },
                children: [
                    {
                        title: "Translate",
                        router: "translate"
                    },
                    {
                        title: "Money transfer",
                        router: "money_transfer"
                    },
                    {
                        title: "Vietnam AI travel",
                        router: "vietnam_ai_travel"
                    },
                    {
                        title: "Meetup Camera",
                        router: "meetup_camera"
                    },
                    {
                        title: "Emergency contact",
                        router: "emergency_contact"
                    }
                ]
            },
            {
                id: "Recently Viewed",
                title: "Recently Viewed",
                type: 'travel-tour',
                style: "slide-1",
                options: {
                    limit: 6
                }
            },
            {
                id: "Location",
                title: "Location",
                type: 'travel-tour',
                style: "slide-2",
                options: {
                    limit: 5
                }
            },
            {
                id: "Location",
                title: "Location",
                type: 'activities',
                style: "slide-2",
            },
            {
                id: "menu-travel",
                title: "Activities",
                type: 'menu-travel',
                style: 'horizontal',
                children: [
                    {
                        id: "66482a90684a48719f0eec46",
                        title: "Motorbike"
                    },
                    {
                        id: "66482a94684a48719f0eec47",
                        title: "Trekking"
                    },
                    {
                        id: "66482aac684a48719f0eec48",
                        title: "Paragliding"
                    },
                    {
                        id: "66482aaf684a48719f0eec49",
                        title: "Surf"
                    },
                    {
                        id: "66482a4a684a48719f0eec45",
                        title: "Diving"
                    },
                    {
                        id: "66482a42684a48719f0eec43",
                        title: "Food"
                    },
                    {
                        id: "66482aca684a48719f0eec4a",
                        title: "Nature"
                    },
                    {
                        id: "662f68a40952fc0c15589399",
                        title: "Culture"
                    }
                ]
            },
            {
                id: "66482a46684a48719f0eec44",
                title: "Best choice this month",
                type: 'travel-tour',
                style: "slide",
                options: {
                    limit: 4
                }
            },
            // {
            //     id: "664c5b9d684a48719f0eec4b",
            //     title: "Events & Festivals",
            //     type: 'new',
            //     style: "new-1",
            // },
            {
                id: "664c5bd3684a48719f0eec4c",
                title: "Tour from Hanoi",
                type: 'travel-tour',
                style: 'slide-3',
                options: {
                    limit: 5
                }
            },
            {
                id: "664c5bd7684a48719f0eec4d",
                title: "Explore Hanoi",
                type: 'travel-tour',
                style: 'slide-3',
                options: {
                    limit: 5
                }
            }
        ];
        return data;
    }

    async getHomeTour() {
        let data: any = [
            {
                id: 'travel-tour-location',
                title: "Location",
                type: 'travel-tour-location',
                style: 'horizontal', // Vertical
            },
            {
                id: "66482a46684a48719f0eec44",
                title: "Best choice this month",
                type: 'travel-tour',
                style: "slide",
            },
            {
                id: "662f68a40952fc0c15589399",
                title: "Culture",
                type: 'travel-tour',
                style: 'horizontal',
            },
            {
                id: "66482a24684a48719f0eec42",
                title: "Advantures",
                type: 'travel-tour',
                style: 'horizontal',
            },
            {
                id: "66482a42684a48719f0eec43",
                title: "Food tour",
                type: 'travel-tour',
                style: 'horizontal',
            }
        ];
        return data;
    }

    async getTourByTravelTour(
        id: IdMongodb,
        body: SearchDto,
        other
    ) {
        const { curency } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { page, limit, type, ...filter } = body;
        let reSearch: any = {
            is_active: true
        }
        let options: any = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
        }
        if (type === "travel-tour") {
            reSearch.travel_type = id;
        } else {
            options.sort = {
                updated_at: -1
            }
        }


        const data = await this.main_repository.findAll(reSearch, null, options)
        let dataItems = [];
        for (let index = 0; index < data.items.length; index++) {
            const item = data.items[index];
            const [weatherData, listPrice] = await Promise.all([
                await this.getTourWeatherById(item?._id),
                await this.price_service.findByLangAndTourId(item?._id)
            ])
            let minPrice = 0;
            for await (const item of listPrice) {
                if (item?.price < minPrice || minPrice == 0) {
                    minPrice = item?.price;
                }
            }
            dataItems.push(new ResTourByTravelType(item, lang, default_lang, {
                weather: weatherData,
                curency: curency_setting,
                price: minPrice,
            }))
        }

        return {
            type: type,
            count: data.count,
            items: dataItems,
        }
    }

    async getTourRelatedById(
        id: IdMongodb,
        body: RelatedDto,
        other
    ) {
        const { curency } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);

        const { limit } = body;
        const page = '1';
        let reSearch: any = {
            is_active: true
        }
        let options: any = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
        }

        options.sort = {
            updated_at: -1
        }


        const data = await this.main_repository.findAll(reSearch, null, options)
        let dataItems = [];
        for (let index = 0; index < data.items.length; index++) {
            const item = data.items[index];
            const [weatherData, listPrice] = await Promise.all([
                await this.getTourWeatherById(item?._id),
                await this.price_service.findByLangAndTourId(item?._id)
            ])
            let minPrice = 0;
            for await (const item of listPrice) {
                if (item?.price < minPrice || minPrice == 0) {
                    minPrice = item?.price;
                }
            }
            dataItems.push(new ResTourByTravelType(item, lang, default_lang, {
                weather: weatherData, curency: curency_setting,
                price: minPrice
            }))
        }

        return {
            count: data.count,
            items: dataItems,
        }
    }

    async getTourCalendarById(
        id: IdMongodb,
        body
    ) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const { limit } = body;
        const page = '1';

        return {
            data: [
                "02-06-2024"
            ]
        }
    }

    async getTourById(
        id: IdMongodb,
        other
    ) {
        const { curency } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const data = await this.main_repository.findOneById(id)
        const curency_setting = await this.curency_service.serviceGetOne(curency);

        const [
            // content_before,
            schedule_beforce,
            price_before,
            service_before,
            weather
        ] = await Promise.all([
            // this.content_service.findByLangAndTourId(tour_before._id, lang),
            this.schedule_service.findByLangAndTourId(id),
            this.price_service.findByLangAndTourId(id),
            this.service_service.findByLangAndTourId(id),
            this.getTourWeatherById(id)
        ]);
        return new ResTourById(data, lang, default_lang, {
            schedule_beforce,
            price_before,
            service_before,
            curency: curency_setting,
            weather
        })
    }

    async getTourReviewByIdOverview(
        id: IdMongodb, options
    ) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;

        // Lấy ratetour
        return this.review_service.findOverviewByTourId(id, options)
    }

    async getTourWeatherById(
        id: IdMongodb
    ) {
        const tourInfo = await this.tourService.findOne(id);
        if (tourInfo) {
            var today = new Date();
            var dd = String(today.getDate()).padStart(2, '0');
            var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
            var yyyy = today.getFullYear();
            const lat = tourInfo?.destination?.geometry?.location?.lat;
            const long = tourInfo?.destination?.geometry?.location?.lng;
            const weatherCache = await this.cacheService.get(
                `weather-${dd}${mm}${yyyy}-lat-${lat}-long-${long}`,
            );
            if (weatherCache) {
                return weatherCache;
            } else {
                const { data } = await this.httpService.axiosRef.get(`https://api.openweathermap.org/data/3.0/onecall?lat=${lat}&lon=${long}&appid=${this.configService.get('Weather_Map_API_KEY')}&exclude=minutely,hourly&units=metric`);
                const current = data?.current ?? null
                const daily = data?.daily ? data?.daily : []
                if (current != null) {
                    const weatherData = {
                        current: {
                            temp: current?.temp,
                            icon: `https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`
                        },
                        daily: daily.map((item: any) => ({
                            day: (new Date(item.dt * 1000)).getDay(),
                            min: item.temp.min,
                            max: item.temp.max,
                            icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`
                        }))
                    };
                    await this.cacheService.set(
                        `weather-${dd}${mm}${yyyy}-lat-${lat}-long-${long}`,
                        weatherData,
                        24 * 60 * 60 * 1000,
                    );
                    return weatherData;
                }
            }
        }
        return {
            current: {
                temp: 0,
                icon: 'https://openweathermap.org/img/wn/10d@2x.png'
            },
            daily: []
        }
    }

    async createOrder(
        body: AppCreateOrderDto,
        user,
        other
    ) {
        const { curency } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        let orderDetail: any = {
            date: body?.date,
            name: body?.name,
            pick_up: body?.pick_up,
            address: body?.address,
            email: body?.email,
            whatsapp: body?.whatsapp,
            messager: body?.messager,
            type: body?.type,
            type_pay: body?.type_pay,
            product_id: body?.product_id,
            status: "paying",
            code: uid(10)
        };

        const checkProductId = await this.tourService.findOne(body?.product_id);
        if (checkProductId) {
            let total = 0;
            let discount = 0;
            let line_item = [];
            let extension = [];
            const line_item_getPrice = body?.line_item.map(item => this.getPrice(item?.id, item?.quality))
            const line_item_getPriceService = body?.extension.map(item => this.getPriceService(item?.id, item?.quality))
            for await (const item of line_item_getPrice) {
                total += item.total
                line_item.push(item)
            }
            for await (const item of line_item_getPriceService) {
                total += item.total
                extension.push(item)
            }
            const curency_setting = await this.curency_service.serviceGetOne("vnd");

            orderDetail.line_item = line_item;
            orderDetail.extension = extension;
            orderDetail.price = {
                total: total,
                discount: discount,
                total_convert_vn: total * curency_setting.transfer
            };
            this.order_service.serviceCreate(orderDetail, user);

            // Update user neu user la firstOrder
            // isFirstOrder
            const serviceInfo = await this.order_service.serviceGetInfo(orderDetail, {
                lang: lang,
                default_lang: default_lang,
                curency
            })
           
            return this.order_service.serviceGetPayData(serviceInfo, {
                lang: lang,
                default_lang: default_lang,
                curency
            });
        } else {
            throw new NotFoundException();
        }
    }

    async getPrice(
        id: IdMongodb, quality: number
    ) {
        let total = 0;
        let price = 0;
        let discount = 0;
        const priceInfoItem = await this.price_service.findOneById(id)
        const priceProduct = priceInfoItem?.price ? priceInfoItem?.price : 0;
        price = priceProduct
        total = priceProduct * quality
        if (priceInfoItem?.children && priceInfoItem?.children.length > 0) {
            for await (const item of priceInfoItem?.children) {
                if (quality >= item?.number) {
                    const priceProduct = item?.price ? item?.price : 0;
                    const priceItem = quality * priceProduct;
                    if (priceItem < total && priceProduct != 0) {
                        total = priceItem
                        price = priceProduct;
                    }
                }
            }
        }
        return {
            id: id,
            quality: quality,
            price: price,
            total: total,
            discount: discount,

        }

    }

    async getPriceService(
        id: IdMongodb, quality: number
    ) {
        let total = 0;
        let price = 0;
        let discount = 0;
        const priceInfoItem = await this.service_service.findOneById(id)
        const priceProduct = priceInfoItem?.price ? priceInfoItem?.price : 0;
        price = priceProduct
        total = priceProduct * quality
        return {
            id: id,
            quality: quality,
            price: price,
            total: total,
            discount: discount,
        }

    }

    async updateThankOrder (
        id: IdMongodb, user, other
    ) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
    }

    async getOrder(id: IdMongodb, user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;

        const orderDetail: any = await this.order_service.serviceGetOne(id, user);
        if (orderDetail) {
            return this.order_service.serviceGetInfo(orderDetail.toJSON(), {
                ...other,
                lang: lang,
                default_lang: default_lang
            })
        } else {
            throw new NotFoundException();
        }
    }

    async getAllOrder(user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;

        const orderList = await this.order_service.serviceGetAll(user);
        if (orderList) {
            return Promise.all(orderList.map((item: any) => this.order_service.serviceGetInfo(item.toJSON(), {
                ...other,
                lang: lang,
                default_lang: default_lang
            })))
        } else {
            throw new NotFoundException();
        }
    }

}
