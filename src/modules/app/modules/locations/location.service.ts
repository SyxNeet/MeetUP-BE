import { LocationRepositoryInterface } from '@modules/locations/interfaces/location.interface';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { ResAppLocation } from './dto/res.location.dto';
import { ConfigService } from '@nestjs/config';
import { I18nContext } from 'nestjs-i18n';
import { IdMongodb } from '@modules/shared/types/common.type';
import { HttpService } from '@nestjs/axios';
import { GiftRepositoryInterface } from '@modules/shared/interfaces/gift.interface';
import { ResGiftByTourId } from '../gifts/dto/res.gift';
import { GetTourGiftDto } from '../tours/dto/req.tourgift.dto';
import { CurencyService } from '@modules/curency/curency.service';

@Injectable()
export class AppLocationService {
    constructor(
        @Inject('LocationRepositoryInterface')
        private readonly main_repository: LocationRepositoryInterface,
        @Inject('GiftRepositoryInterface')
        private readonly gift_repository: GiftRepositoryInterface,
        private readonly configService: ConfigService,
        private readonly httpService: HttpService,
        private readonly curency_service: CurencyService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,

    ) {
    }

    async serviceGetLocation(query, user, other?: any) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const { page, limit, ...filter } = query;
        let reSearch: any = {
            is_active: "approved",
        }
        if (other?.block) {
            reSearch._id = {
                $ne: other?.block,
            }
        }
        let options: any = {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit),
        }
        const data = await this.main_repository.findAll(reSearch, null, options)
        const list = [];
        for await (const item of data.items) {
            const [giftData] = await Promise.all([
                this.gift_repository.findCount({
                    locationId: item?._id
                }),
            ])
            list.push(new ResAppLocation(item, lang, default_lang, {
                gift: giftData
            }))
        }
        return {
            count: data.count,
            items: list,
        }
    }

    async getLocationById(id, user) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const data = await this.main_repository.findOneById(id)
        const info = new ResAppLocation(data, lang, default_lang)
        return [
            {
                id: id,
                title: "Special gift",
                "type": "location-gift",
                "style": "slide",
                options: {
                    limit: 4
                }
            },
            // {
            //     id: id,
            //     title: "Special things in " + info.name,
            //     "type": "location-special",
            //     "style": "grid",
            //     options: {
            //         limit: 4
            //     }
            // },
            {
                id: id,
                title: "Weather",
                "type": "location-weather",
                "style": "grid",
                options: {
                    limit: 4
                }
            },
            {
                id: id,
                title: "Tours",
                "type": "tour-by-location",
                "style": "slide",
                options: {
                    limit: 6,
                    view_all: false
                }
            },
        ].concat(
            // info?.travelTypeList.map(item => ({
            //     id: item._id,
            //     title: item?.name,
            //     "type": "travel-tour",
            //     "style": "slide",
            //     options: {
            //         limit: 6
            //     }
            // })),
            [{
                id: id,
                title: "Another location",
                "type": "location-another",
                "style": "slide",
                options: {
                    limit: 6
                }
            }])
    }

    async getLocationGiftById(id: IdMongodb,
        body: GetTourGiftDto,
        other
    ) {
        const { curency, user } = other
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const lang = I18nContext.current().lang;
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const { page, limit, ...filter } = body;
        let reSearch: any = {
            locationId: id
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

    async getLocationWeatherById(
        id: IdMongodb
    ) {
        const locationInfo = await this.main_repository.findOneById(id);
        if (locationInfo) {
            var today = new Date();
            var dd = String(today.getDate()).padStart(2, '0');
            var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
            var yyyy = today.getFullYear();
            const lat = locationInfo?.location?.coordinates[1];
            const long = locationInfo?.location?.coordinates[0];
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
                            icon: `https://openweathermap.org/img/wn/${current.weather[0].icon}@2x.png`,
                            type: current.weather[0].icon
                        },
                        daily: daily.map((item: any) => ({
                            day: (new Date(item.dt * 1000)).getDay(),
                            min: item.temp.min,
                            max: item.temp.max,
                            icon: `https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`,
                            type: item.weather[0].icon,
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

    async getLocationByIdMap(
        id: string
    ) {
        const locationInfo = await this.main_repository.findOneByCondition({
            "map.id": id
        });
        if (locationInfo) {
            return locationInfo
        }
        return null
    }

    async getLocationInfoById(id) {
        return this.main_repository.findOneById(id)
    }
}
