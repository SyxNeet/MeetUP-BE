import { BookmarkService } from '@modules/bookmark/bookmark.service';
import { CurencyService } from '@modules/curency/curency.service';
import { LangService } from '@modules/langs/lang.service';
import { OrderService } from '@modules/orders/order.service';
import { GiftRepositoryInterface } from '@modules/shared/interfaces/gift.interface';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursReviewService } from '@modules/tour-reviews/tours-review.service';
import { TourScheduleService } from '@modules/tour-schedule/tour-schedule.service';
import { TourServiceService } from '@modules/tour-service/tour-service.service';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ToursService } from '@modules/tours/tours.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { I18nContext } from 'nestjs-i18n';
import { uid } from 'uid';
import { AppCreateOrderDto } from './dto/app-create-order.dto';

@Injectable()
export class AppService {
    constructor(
        @Inject('ToursRepositoryInterface')
        private readonly main_repository: ToursRepositoryInterface,
        @Inject('GiftRepositoryInterface')
        private readonly gift_repository: GiftRepositoryInterface,
        private readonly tourService: ToursService,
        private readonly configService: ConfigService,
        private readonly schedule_service: TourScheduleService,
        private readonly price_service: TourPriceService,
        private readonly review_service: ToursReviewService,
        private readonly service_service: TourServiceService,
        private readonly curency_service: CurencyService,
        private readonly order_service: OrderService,
        private readonly lang_service: LangService,
        private readonly weather_service: ToursWeatherService,
        private readonly bookmark_service: BookmarkService,
        private readonly httpService: HttpService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,

    ) {
    }

    async getAppConfig() {
        const [curency, langs] = await Promise.all([
            this.curency_service.getAll(),
            this.lang_service.getAll()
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
                type: 'travel-tour-recently-viewed',
                style: "horizontal",
                options: {
                    limit: 6
                }
            },
            {
                id: "Location",
                title: "Location",
                "type": "travel-tour-location",
                "style": "horizontal",
                options: {
                    limit: 5
                }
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
                "type": "travel-tour",
                "style": "slide",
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
                "type": "travel-tour",
                "style": "horizontal",
                options: {
                    limit: 5
                }
            },
            {
                id: "664c5bd7684a48719f0eec4d",
                title: "Explore Hanoi",
                "type": "travel-tour",
                "style": "horizontal",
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
            code: uid(10),
        };


        const checkProductId = await this.tourService.findOne(body?.product_id);

        if (checkProductId) {
            let total = 0;
            let total_cost = 0;
            let discount = 0;
            let line_item = [];
            let extension = [];

            // Pick location_go
            let cost_location_go = 0;
            for await (const item_location_go of checkProductId?.location_go) {
                if (item_location_go?.displayName === body?.pick_up) {
                    cost_location_go = item_location_go?.price || 0;
                }
            }


            const line_item_getPrice = body?.line_item.map(item => this.getPrice(item?.id, item?.quality, cost_location_go))
            const line_item_getPriceService = body?.extension.map(item => this.getPriceService(item?.id, item?.quality, item?.type))
            for await (const item of line_item_getPrice) {
                total += item.total
                total_cost += item.total_cost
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
                total_cost: total_cost,
                total_convert_vn: total * curency_setting.transfer
            };
            const infoCreate = await this.order_service.serviceCreate(orderDetail, user);

            // Update user neu user la firstOrder
            // isFirstOrder 
            const serviceInfo = await this.order_service.serviceGetInfo({ ...orderDetail, _id: infoCreate?._id }, {
                lang: lang,
                default_lang: default_lang,
                curency
            })

            return this.order_service.serviceGetPayData(serviceInfo, lang);
        } else {
            throw new NotFoundException();
        }
    }

    async getPrice(
        id: IdMongodb, quality: number, cost_location_go: number
    ) {
        let total = 0;
        let price = 0;
        let discount = 0;
        let total_cost = 0;

        const priceInfoItem = await this.price_service.findOneById(id)
        const priceProduct = priceInfoItem?.price ? priceInfoItem?.price : 0;
        price = priceProduct
        total_cost = quality * cost_location_go
        total = priceProduct * quality + total_cost

        if (priceInfoItem?.children && priceInfoItem?.children.length > 0) {
            for await (const item of priceInfoItem?.children) {
                if (quality >= item?.number) {
                    const priceProduct = item?.price ? item?.price : 0;
                    const priceItem = quality * priceProduct + total_cost;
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
            total_cost: total_cost,
            discount: discount,
        }

    }

    async getPriceService(
        id: IdMongodb, quality: number,
        type: string
    ) {
        if (type == "service") {
            let total = 0;
            let price = 0;
            let discount = 0;
            const priceInfoItem = await this.service_service.findOneById(id)
            const priceProduct = priceInfoItem?.price ? priceInfoItem?.price : 0;
            price = priceProduct
            total = priceProduct * quality
            return {
                id: id,
                type: type,
                quality: quality,
                price: price,
                total: total,
                discount: discount,
            }
        } else if (type == "gift") {
            let total = 0;
            let price = 0;
            let discount = 0;
            const priceInfoItem = await this.gift_repository.findOneById(id)
            if (priceInfoItem) {
                const priceProduct = priceInfoItem?.price ? priceInfoItem?.price : 0;
                price = priceProduct
                discount = priceProduct * quality
                return {
                    id: id,
                    type: type,
                    quality: quality,
                    price: price,
                    total: total,
                    discount: discount,
                }
            }
        } else {
            return {
                id: id,
                type: "unknown",
                quality: quality,
                price: 0,
                total: 0,
                discount: 0,
            }
        }

    }


    async getOrder(id: IdMongodb, user, other) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;

        const orderDetail: any = await this.order_service.serviceGetOne(id, user);
        if (orderDetail) {
            const serviceInfo = await this.order_service.serviceGetInfo(orderDetail.toJSON(), {
                ...other,
                lang: lang,
                default_lang: default_lang
            })

            return this.order_service.serviceGetPayData(serviceInfo, lang);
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
