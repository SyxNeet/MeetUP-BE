import { TourContentService } from '@modules/tour-content/tour.content.service';
import { Inject, Injectable } from '@nestjs/common';
import { SearchDto } from './dto/search.dto';
import { ToursService } from '@modules/tours/tours.service';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ResTourByTravelType } from './dto/res.search.dto';
import { I18nContext } from 'nestjs-i18n';
import { ConfigService } from '@nestjs/config';
import { ResTourById } from './dto/res.tour-detai.dto';
import { TourScheduleService } from '@modules/tour-schedule/tour-schedule.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursReviewService } from '@modules/tour-reviews/tours-review.service';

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
    ) {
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
        body: SearchDto
    ) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const { page, limit, type, ...filter } = body;
        let reSearch: any = {
            is_active: "approved"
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
        return {
            type: type,
            count: data.count,
            items: data.items.map(item => new ResTourByTravelType(item, lang, default_lang)),
        }
    }

    async getTourById(
        id: IdMongodb,
    ) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const data = await this.main_repository.findOneById(id)

        const [
            // content_before,
            schedule_beforce, price_before] = await Promise.all([
                // this.content_service.findByLangAndTourId(tour_before._id, lang),
                this.schedule_service.findByLangAndTourId(id),
                this.price_service.findByLangAndTourId(id),
            ]);

        return new ResTourById(data, lang, default_lang, {
            schedule_beforce, price_before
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
        id: IdMongodb, options
    ) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;

        // Lấy ratetour
        return this.review_service.findOverviewByTourId(id, options)
    }

}
