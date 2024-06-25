import { ResTourByTravelType } from '@modules/app/dto/res.search.dto';
import { ResTourById } from '@modules/app/dto/res.tour-detai.dto';
import { RelatedDto, SearchDto } from '@modules/app/dto/search.dto';
import { BookmarkService } from '@modules/bookmark/bookmark.service';
import { CurencyService } from '@modules/curency/curency.service';
import { LangService } from '@modules/langs/lang.service';
import { OrderService } from '@modules/orders/order.service';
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

@Injectable()
export class AppTourService {
    constructor(
        @Inject('ToursRepositoryInterface')
        private readonly main_repository: ToursRepositoryInterface,
        private readonly tourService: ToursService,
        private readonly configService: ConfigService,
        private readonly schedule_service: TourScheduleService,
        private readonly price_service: TourPriceService,
        private readonly review_service: ToursReviewService,
        private readonly service_service: TourServiceService,
        private readonly curency_service: CurencyService,
        private readonly weather_service: ToursWeatherService,
        private readonly bookmark_service: BookmarkService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,

    ) {
    }

    async getTourByTravelTour(
        id: IdMongodb,
        body: SearchDto,
        other
    ) {
        const { curency, user } = other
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
            const [weatherData, listPrice, bookmark] = await Promise.all([
                this.weather_service.getTourWeatherById(item?._id),
                this.price_service.findByLangAndTourId(item?._id),
                this.bookmark_service.serviceCheckBookmark(item?._id, user)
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
                bookmark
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
        const { curency, user } = other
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
            const [weatherData, listPrice, bookmark] = await Promise.all([
                this.weather_service.getTourWeatherById(item?._id),
                this.price_service.findByLangAndTourId(item?._id),
                this.bookmark_service.serviceCheckBookmark(item?._id, user)
            ])
            let minPrice = 0;
            for await (const item of listPrice) {
                if (item?.price < minPrice || minPrice == 0) {
                    minPrice = item?.price;
                }
            }
            dataItems.push(new ResTourByTravelType(item, lang, default_lang, {
                weather: weatherData, curency: curency_setting,
                price: minPrice,
                bookmark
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
        const { curency, user } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const data = await this.main_repository.findOneById(id)
        const curency_setting = await this.curency_service.serviceGetOne(curency);

        const [
            // content_before,
            schedule_beforce,
            price_before,
            service_before,
            weather,
            bookmark,
        ] = await Promise.all([
            // this.content_service.findByLangAndTourId(tour_before._id, lang),
            this.schedule_service.findByLangAndTourId(id),
            this.price_service.findByLangAndTourId(id),
            this.service_service.findByLangAndTourId(id),
            this.weather_service.getTourWeatherById(id),
            this.bookmark_service.serviceCheckBookmark(id, user)
        ]);
        return new ResTourById(data, lang, default_lang, {
            schedule_beforce,
            price_before,
            service_before,
            curency: curency_setting,
            weather,
            bookmark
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

    async getTourAutoComplate(
        body: SearchDto,
        other
    ) {
        
    }
}
