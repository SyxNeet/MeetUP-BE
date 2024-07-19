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
import { CommissionService } from '@modules/commission/commission.service';

@Injectable()
export class AppService {
  constructor(
    private readonly curency_service: CurencyService,
    private readonly lang_service: LangService,
    @Inject(CACHE_MANAGER)
    private cacheService: Cache,
  ) { }

  async getAppConfig() {
    const [curency, langs] = await Promise.all([
      this.curency_service.getAll(),
      this.lang_service.getAll(),
    ]);
    return {
      in_review: false,
      curency: curency.map((item) => ({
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
      langs: langs.map((item) => ({
        id: item?._id,
        slug: item?.slug,
        name: item?.name,
        icon: item?.icon,
        is_default: item?.is_default,
      })),
    };
  }

  async getHome() {
    let data: any = [
      {
        id: 'menu',
        title: '',
        type: 'menu',
        style: 'menu-horizontal', // Vertical
        option: {
          show: 5,
        },
        children: [
          {
            title: 'Translate',
            router: 'translate',
          },
          {
            title: 'Money transfer',
            router: 'money_transfer',
          },
          {
            title: 'Vietnam AI travel',
            router: 'vietnam_ai_travel',
          },
          {
            title: 'Meetup Camera',
            router: 'meetup_camera',
          },
          {
            title: 'Emergency contact',
            router: 'emergency_contact',
          },
        ],
      },
      {
        id: 'recently-viewed',
        title: 'Recently Viewed',
        type: 'travel-tour-recently-viewed',
        style: 'horizontal',
        options: {
          limit: 6,
        },
      },
      {
        id: 'Location',
        title: 'Location',
        type: 'travel-tour-location',
        style: 'horizontal',
        options: {
          limit: 5,
        },
      },
      {
        id: 'menu-travel',
        title: 'Activities',
        type: 'menu-travel',
        style: 'horizontal',
        children: [
          {
            id: '66482a90684a48719f0eec46',
            title: 'Motorbike',
          },
          {
            id: '66482a94684a48719f0eec47',
            title: 'Trekking',
          },
          {
            id: '66482aac684a48719f0eec48',
            title: 'Paragliding',
          },
          {
            id: '66482aaf684a48719f0eec49',
            title: 'Surf',
          },
          {
            id: '66482a4a684a48719f0eec45',
            title: 'Diving',
          },
          {
            id: '66482a42684a48719f0eec43',
            title: 'Food',
          },
          {
            id: '66482aca684a48719f0eec4a',
            title: 'Nature',
          },
          {
            id: '662f68a40952fc0c15589399',
            title: 'Culture',
          },
        ],
      },
      {
        id: '66482a46684a48719f0eec44',
        title: 'Best choice this month',
        type: 'travel-tour',
        style: 'slide',
        options: {
          limit: 4,
        },
      },
      // {
      //     id: "664c5b9d684a48719f0eec4b",
      //     title: "Events & Festivals",
      //     type: 'new',
      //     style: "new-1",
      // },
      {
        id: '664c5bd3684a48719f0eec4c',
        title: 'Tour from Hanoi',
        type: 'travel-tour',
        style: 'horizontal',
        options: {
          limit: 5,
        },
      },
      {
        id: '664c5bd7684a48719f0eec4d',
        title: 'Explore Hanoi',
        type: 'travel-tour',
        style: 'horizontal',
        options: {
          limit: 5,
        },
      },
    ];
    return data;
  }

  async getHomeTour() {
    let data: any = [
      {
        id: 'travel-tour-location',
        title: 'Location',
        type: 'travel-tour-location',
        style: 'horizontal', // Vertical
      },
      {
        id: '66482a46684a48719f0eec44',
        title: 'Best choice this month',
        type: 'travel-tour',
        style: 'slide',
      },
      {
        id: '662f68a40952fc0c15589399',
        title: 'Culture',
        type: 'travel-tour',
        style: 'horizontal',
      },
      {
        id: '66482a24684a48719f0eec42',
        title: 'Advantures',
        type: 'travel-tour',
        style: 'horizontal',
      },
      {
        id: '66482a42684a48719f0eec43',
        title: 'Food tour',
        type: 'travel-tour',
        style: 'horizontal',
      },
    ];
    return data;
  }
  
}
