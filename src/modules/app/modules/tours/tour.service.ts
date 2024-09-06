import { ResTourStyleList } from '@modules/app/dto/res.search.dto';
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
import { TravelTypeRepositoryInterface } from '@modules/travel-type/interfaces/travel-type.interface';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cache } from 'cache-manager';
import { I18nContext } from 'nestjs-i18n';
import { uid } from 'uid';
import { APP_TOUR_FILTER_SETTING, QuerySettingFilter, SearchAutoCompalteDto } from './dto/req.autocomplate.dto';
import { GoogleMapService } from '@modules/google-map/google-map.service';
import { ESort, ESumbol, SearchFilterDto } from './dto/req.filter.dto';
import { Model, QueryOptions } from 'mongoose';
import { Tour } from '@modules/shared/entities/tour.entity';
import { GetTourGiftDto } from './dto/req.tourgift.dto';
import { ImageDtoType } from '@modules/shared/dto/image.dto';
import { ResGiftByTourId } from '../gifts/dto/res.gift';
import { ResGiftInListTour } from './dto/res.gift.dto';
import { GiftRepositoryInterface } from './interfaces/gift.interface';
import { RecentlViewedRepositoryInterface } from './interfaces/recentl-viewed.interface';
import { HistorySearchRepositoryInterface } from './interfaces/history-search.interface';
import { AppOrderService } from '../orders/order.service';
import { AppLocationService } from '../locations/location.service';
import { InjectModel } from '@nestjs/mongoose';
import { TourContent } from '@modules/shared/entities/tour-content.entity';
import slugify from 'slugify';

@Injectable()
export class AppTourService {
    constructor(
        @InjectModel(Tour.name)
        protected tourModel: Model<Tour>,
        @InjectModel(TourContent.name)
        protected tourContentModel: Model<TourContent>,
        @Inject('ToursRepositoryInterface')
        private readonly main_repository: ToursRepositoryInterface,
        @Inject('TravelTypeRepositoryInterface')
        private readonly travel_tour_repository: TravelTypeRepositoryInterface,
        @Inject('GiftRepositoryInterface')
        private readonly gift_repository: GiftRepositoryInterface,
        @Inject('RecentlViewedRepositoryInterface')
        private readonly recentlViewed_repository: RecentlViewedRepositoryInterface,
        @Inject('HistorySearchRepositoryInterface')
        private readonly historySearch_repository: HistorySearchRepositoryInterface,
        private readonly tourService: ToursService,
        private readonly configService: ConfigService,
        private readonly schedule_service: TourScheduleService,
        private readonly price_service: TourPriceService,
        private readonly review_service: ToursReviewService,
        private readonly service_service: TourServiceService,
        private readonly curency_service: CurencyService,
        private readonly weather_service: ToursWeatherService,
        private readonly bookmark_service: BookmarkService,
        private readonly google_map_service: GoogleMapService,
        private readonly order_service: AppOrderService,
        private readonly location_service: AppLocationService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,

    ) {
    }

    async getTourSettingsFillter(
        query: QuerySettingFilter
    ) {
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = today.getFullYear();
        const dataCache = await this.cacheService.get(
            query?.type === "Web" ? `TourSettingsFillter-${dd}${mm}${yyyy}-WEB` : `TourSettingsFillter-${dd}${mm}${yyyy}`,
        );
        if (dataCache) {
            return dataCache;
        } else {
            const travelTour = await this.travel_tour_repository.findAll({})
            let travelType =
                query?.type !== "Web" ? [{
                    "id": "recently-viewed",
                    "name": "Recently Viewed",
                    "images": null
                }] : []

            const data = {
                travelType: [
                    ...travelType,
                    ...travelTour.items.map(item => ({
                        id: item._id,
                        name: item.name,
                        images: item?.images ? new ImageDtoType(item?.images) : null
                    })),

                ],
                duration: [
                    {
                        name: "All",
                        key: "all",
                        "symbol": "all"
                    },
                    {
                        name: "1 day",
                        key: "1",
                        "symbol": "="
                    },
                    {
                        name: "2 day",
                        key: "2",
                        "symbol": "="
                    },
                    {
                        name: "3 day",
                        key: "3",
                        "symbol": "="
                    },
                    {
                        name: "5 day",
                        key: "5",
                        "symbol": "="
                    },
                    {
                        name: ">5 day",
                        key: "5",
                        "symbol": ">"
                    },
                ],
                sort: [
                    {
                        name: "All",
                        key: "all",
                    },
                    {
                        name: "Low - High Price",
                        key: "price_asc",
                    },
                    {
                        name: "High - Low Price",
                        key: "price_desc",
                    },
                    {
                        name: "Low - High Rate",
                        key: "rate_asc",
                    },
                    {
                        name: "High - Low Rate",
                        key: "rate_desc",
                    },
                ]
            }
            await this.cacheService.set(
                query?.type === "Web" ? `TourSettingsFillter-${dd}${mm}${yyyy}-WEB` : `TourSettingsFillter-${dd}${mm}${yyyy}`,
                data,
                24 * 60 * 60 * 1000,
            );
            return data
        }

    }

    async getTourFilter(query: SearchFilterDto, other) {
        const { curency, user } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { page, limit, keyword, sort, ...filter } = query;
        let reSearch: any = {
            is_active: true
        }

        let sortBy: QueryOptions<Tour>["sort"] = {

        }
        switch (sort) {
            case ESort.All: {
                sortBy.updated_at = -1
                break;
            }
            case ESort.Price_ASC: {
                sortBy.price = 1
                break;
            }
            case ESort.Price_DESC: {
                sortBy.price = -1
                break;
            }
            case ESort.Rate_ASC: {
                sortBy.rate = 1
                break;
            }
            case ESort.Rate_DESC: {
                sortBy.rate = -1
                break;
            }
        }
        let options: QueryOptions<Tour> = {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
            sort: sortBy
        }
        switch (filter?.duration_symbol) {
            case ESumbol.Equal: {
                reSearch.numberOfDays = filter?.duration;
                break;
            }
            case ESumbol.High: {
                reSearch.numberOfDays = { $gt: filter?.duration };
                break;
            }
            case ESumbol.Low: {
                reSearch.numberOfDays = { $lt: filter?.duration };
                break;
            }
        }
        let dataItems = [];
        if (filter?.travel_type == "recently-viewed") {
            if (other?.user) {
                const recentlViewed = await this.recentlViewed_repository.findAll({
                    userId: user?._id,
                }, null, options)
                let dataItems = [];
                if (recentlViewed?.items) {
                    dataItems = recentlViewed.items.map(item => this.genContentForList(item.tourId, {
                        curency_setting,
                        lang,
                        user
                    }))
                }
                return {
                    count: recentlViewed.count,
                    items: await Promise.all(dataItems),
                }
            } else {
                return {
                    count: 0,
                    items: [],
                }
            }
        } else {
            if (query?.keyword) {
                if (other?.user) {
                    await this.historySearch_repository.create({
                        userId: user?._id,
                        searchText: keyword
                    })
                }

                // reSearch["$text"] = { $search: keyword }
                const searchContext = {
                    keysearch: { $regex: new RegExp(slugify(keyword.toLowerCase() || "", ""), 'i') },
                    lang,
                    deleted_at: null
                }
                const [data, count] = await Promise.all([
                    this.tourContentModel.find(searchContext, null, options).populate("tourId"),
                    this.tourContentModel.countDocuments(searchContext)
                ])
                if (data) {
                    dataItems = data.map(item => this.genContentForList(item.tourId, {
                        curency_setting,
                        lang,
                        user,
                        content: {
                            name: item?.name,
                            content: item?.content
                        }
                    }))
                }
                return {
                    count: count,
                    items: await Promise.all(dataItems),
                }
            } else {
                if (filter?.travel_type != "all" && filter?.travel_type != "All") {
                    reSearch.travel_type = filter?.travel_type;
                }
                const data = await this.main_repository.findAll(reSearch, null, options)
                if (data?.items) {
                    dataItems = data.items.map(item => this.genContentForList(item, {
                        curency_setting,
                        lang,
                        user
                    }))
                }
                return {
                    count: data.count,
                    items: await Promise.all(dataItems),
                }
            }
        }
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
        if (type === "travel-tour-recently-viewed") {
            const recentlViewed = await this.recentlViewed_repository.findAll({
                userId: user?._id,
            }, null, {
                ...options,
                sort: {
                    timestamp: -1
                }
            })
            let dataItems = [];
            for (let index = 0; index < recentlViewed.items.length; index++) {
                const item = recentlViewed.items[index];
                const itemContent = await this.genContentForList(item?.tourId, {
                    curency_setting,
                    lang,
                    user
                })
                dataItems.push(itemContent)
            }
            // recentlViewed.items.map((item) => this.genContentForList(item?.tourId, {
            //     curency_setting,
            //     lang,
            //     user
            // }))
            return {
                type: type,
                count: recentlViewed.count,
                items: dataItems,
            }
        } else {
            if (type === "travel-tour") {
                reSearch.travel_type = id;
            } else if (type === "tour-by-location") {
                const locationInfo = await this.location_service.getLocationInfoById(id)
                if (locationInfo?.location?.coordinates) {
                    reSearch["destination.location"] = {
                        "latitude": locationInfo?.location?.coordinates[1],
                        "longitude": locationInfo?.location?.coordinates[0]
                    }
                }
            } else {
                options.sort = {
                    updated_at: -1
                }
            }

            const data = await this.main_repository.findAll(reSearch, null, options)
            let dataItems = [];
            for (let index = 0; index < data.items.length; index++) {
                const item = data.items[index];
                const itemContent = await this.genContentForList(item, {
                    curency_setting,
                    lang,
                    user
                })
                dataItems.push(itemContent)
            }
            return {
                type: type,
                count: data.count,
                items: dataItems,
            }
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
            const itemContent = await this.genContentForList(item, {
                curency_setting,
                lang,
                user
            })
            dataItems.push(itemContent)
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
            checkIsFirstDeal,
            content
        ] = await Promise.all([
            // this.content_service.findByLangAndTourId(tour_before._id, lang),
            this.schedule_service.findByLangAndTourId(id),
            this.price_service.findByLangAndTourId(id),
            this.service_service.findByLangAndTourId(id),
            this.weather_service.getTourWeatherById(id),
            this.bookmark_service.serviceCheckBookmark(id, user),
            this.order_service.getIsFirstDeal(user),
            this.tourContentModel.findOne({
                tourId: data._id,
                lang: lang
            })
        ]);
        // kiem tra xem co phai don dau tien ko
        const recentlViewedCheck = await this.recentlViewed_repository.findOneByCondition({
            userId: user?._id,
            tourId: id
        })
        if (recentlViewedCheck) {
            await this.recentlViewed_repository.update(recentlViewedCheck?._id, {
                timestamp: Math.floor(Date.now() / 1000) | 0
            })
        } else {
            await this.recentlViewed_repository.create({
                userId: user?._id,
                tourId: id,
                timestamp: Math.floor(Date.now() / 1000) | 0
            })
        }
        return new ResTourById(data, lang, default_lang, {
            schedule_beforce,
            price_before,
            service_before,
            curency: curency_setting,
            weather,
            bookmark,
            content,
            isFirstDeal: checkIsFirstDeal
        })
    }

    async getTourBySlug(
        slug: string,
        other
    ) {
        const { curency, user } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const data = await this.tourModel.findOne({
            slug: slug
        })
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        if(!data){
            throw new NotFoundException()
        }
        const id = data.id
        const [
            // content_before,
            schedule_beforce,
            price_before,
            service_before,
            weather,
            bookmark,
            checkIsFirstDeal,
            content
        ] = await Promise.all([
            // this.content_service.findByLangAndTourId(tour_before._id, lang),
            this.schedule_service.findByLangAndTourId(id),
            this.price_service.findByLangAndTourId(id),
            this.service_service.findByLangAndTourId(id),
            this.weather_service.getTourWeatherById(id),
            this.bookmark_service.serviceCheckBookmark(id, user),
            this.order_service.getIsFirstDeal(user),
            this.tourContentModel.findOne({
                tourId: data._id,
                lang: lang
            })
        ]);
        // kiem tra xem co phai don dau tien ko
        const recentlViewedCheck = await this.recentlViewed_repository.findOneByCondition({
            userId: user?._id,
            tourId: id
        })
        if (recentlViewedCheck) {
            await this.recentlViewed_repository.update(recentlViewedCheck?._id, {
                timestamp: Math.floor(Date.now() / 1000) | 0
            })
        } else {
            await this.recentlViewed_repository.create({
                userId: user?._id,
                tourId: id,
                timestamp: Math.floor(Date.now() / 1000) | 0
            })
        }
        return new ResTourById(data, lang, default_lang, {
            schedule_beforce,
            price_before,
            service_before,
            curency: curency_setting,
            weather,
            bookmark,
            content,
            isFirstDeal: checkIsFirstDeal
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

    async getTourReviewByGoogle(
        id: IdMongodb
    ) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const tourInfo = await this.main_repository.findOneById(id)

        // Lấy ratetour
        if (tourInfo?.google_map_url?.id) {
            return this.google_map_service.getReviewGoogleByPlaceId(tourInfo?.google_map_url?.id)
        } else {
            return new NotFoundException();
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

    async getTourGiftById(
        id: IdMongodb,
        body: GetTourGiftDto,
        other
    ) {
        const { curency, user } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { page, limit, ...filter } = body;
        let reSearch: any = {
            tourId: id
        }
        let options: any = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
            sort: {
                updated_at: -1,
            }
        }

        const data = await this.gift_repository.findAll(reSearch, null, options)
        return {
            count: data.count,
            items: data.items.map(i => new ResGiftByTourId(i, lang, default_lang, {
                curency: curency_setting,
            })),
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
        body: SearchAutoCompalteDto,
        other
    ) {
        const { user, curency } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        if (body.type == APP_TOUR_FILTER_SETTING.AUTOCOMPLATE_MODE) {
            // Trar ve 5 tour trong best tour
            const page = '1'
            const limit = '5'
            let reSearch: any = {
                is_active: true,
            }
            reSearch[`content.${lang}.name`] = {
                $regex: body.keyword, $options: 'i'
            }
            if (other?.user) {
                await this.historySearch_repository.create({
                    userId: user?._id,
                    searchText: body.keyword
                })
            }

            let options: any = {
                skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
                limit: parseInt(limit),
            }

            options.sort = {
                updated_at: -1
            }
            console.log('user', body.type);
            const [google_data, data] = await Promise.all([
                this.google_map_service.placesSearchText(body.keyword),
                this.main_repository.findAll(reSearch, null, options)
            ])
            console.log('data', 1);
            let dataItems = [];
            for (let index = 0; index < data.items.length; index++) {
                const item = data.items[index];
                const itemContent = await this.genContentForList(item, {
                    curency_setting,
                    lang,
                    user: other?.user
                })
                dataItems.push(itemContent)
            }
            let dataMap = [];
            for (let index = 0; index < google_data.length; index++) {
                const item = google_data[index];
                const itemContent = await this.location_service.getLocationByIdMap(item?.id)
                dataMap.push({
                    ...item,
                    id: itemContent?._id
                })
            }
            return {
                location: dataMap,
                data_tour: dataItems
            }
        } else {
            // Trar ve 5 tour trong best tour

            const page = '1'
            const limit = '5'
            let reSearch: any = {
                is_active: true,
                travel_type: '66482a46684a48719f0eec44'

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
                const itemContent = await this.genContentForList(item, {
                    curency_setting,
                    lang,
                    user
                })
                dataItems.push(itemContent)
            }

            if (other?.user) {
                const dataSearch = await this.historySearch_repository.findAllNoCount({
                    userId: user?._id
                }, null, {
                    skip: 0,
                    limit: 5,
                    sort: {
                        created_at: -1
                    }
                })
                return {
                    history: dataSearch.length > 0 ? dataSearch.map(item => item?.searchText) : [],
                    data_tour: dataItems
                }
            } else {
                return {
                    history: [],
                    data_tour: dataItems
                }
            }
        }
    }

    async genContent(id: IdMongodb, other) {
        const { curency, user } = other
        const lang = I18nContext.current().lang;
        const data = await this.main_repository.findOneById(id)
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        return this.genContentForList(data, {
            curency_setting,
            lang,
            user
        })
    }

    async genContentForList(item, {
        curency_setting,
        lang,
        user,
        content = null
    }) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const [
            weatherData
            , bookmark
            , listGift
        ] = await Promise.all([
            this.weather_service.getTourWeatherByLocation(item?.destination?.location?.latitude, item?.destination?.location?.longitude)
            , user ? this.bookmark_service.serviceCheckBookmark(item?._id, user) : false
            , this.gift_repository.findAllNoCount({
                tourId: item?._id
            })
        ])
        return new ResTourStyleList(item, lang, default_lang, {
            weather: weatherData,
            curency: curency_setting,
            price: item?.price,
            bookmark,
            content,
            gift: listGift ? listGift.map(item => new ResGiftInListTour(item, lang, default_lang)) : []
        })
    }
}
