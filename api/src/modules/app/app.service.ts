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

@Injectable()
export class AppService {
    constructor(
        @Inject('ToursRepositoryInterface')
        private readonly main_repository: ToursRepositoryInterface,
        private tourService: ToursService,
        private readonly configService: ConfigService,
        private readonly schedule_service: TourScheduleService,
        private readonly price_service: TourPriceService,
    ) {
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
}
