import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TourWeather } from './entities/weather.entity';
import { TourWeatherRepositoryInterface } from './interfaces/tour-weather.interface';
export declare class ToursWeatherService extends BaseServiceAbstract<TourWeather> {
    private readonly main_repository;
    private caslAbilityFactory;
    constructor(main_repository: TourWeatherRepositoryInterface, caslAbilityFactory: CaslAbilityFactory);
    findWeatherByTourId(id: IdMongodb, options: any): Promise<import("@modules/shared/types/common.type").FindAllResponse<TourWeather>>;
}
