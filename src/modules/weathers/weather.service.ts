import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Inject, Injectable } from '@nestjs/common';
import { TourWeather } from './entities/weather.entity';
import { TourWeatherRepositoryInterface } from './interfaces/tour-weather.interface';
import { ToursService } from '@modules/tours/tours.service';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class ToursWeatherService extends BaseServiceAbstract<TourWeather> {
    constructor(
        @Inject('TourWeatherRepositoryInterface')
        private readonly main_repository: TourWeatherRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory,
        private readonly configService: ConfigService,
        private tourService: ToursService,
        private readonly httpService: HttpService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,

    ) {
        super(main_repository);
    }

    async findWeatherByTourId(id: IdMongodb, options) {
        return this.main_repository.findAll({ tourId: id }, null, options);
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
            const lat = tourInfo?.destination?.location?.latitude;
            const long = tourInfo?.destination?.location?.longitude;
            const weatherCache = await this.cacheService.get(
                `weather-${dd}${mm}${yyyy}-lat-${lat}-long-${long}`,
            );
            if (tourInfo?.destination?.location?.latitude && tourInfo?.destination?.location?.longitude) {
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
            } else {
                return {
                    current: {
                        temp: 0,
                        icon: 'https://openweathermap.org/img/wn/10d@2x.png'
                    },
                    daily: []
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

    async getTourWeatherByLocation(
        lat: number,
        long: number,
    ) {

        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0!
        var yyyy = today.getFullYear();
        const weatherCache = await this.cacheService.get(
            `weather-${dd}${mm}${yyyy}-lat-${lat}-long-${long}`,
        );
        if (lat && long) {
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
        } else {
            return {
                current: {
                    temp: 0,
                    icon: 'https://openweathermap.org/img/wn/10d@2x.png'
                },
                daily: []
            }
        }

    }
}
