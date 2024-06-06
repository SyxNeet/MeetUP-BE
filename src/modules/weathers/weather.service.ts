import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { Inject, Injectable } from '@nestjs/common';
import { TourWeather } from './entities/weather.entity';
import { TourWeatherRepositoryInterface } from './interfaces/tour-weather.interface';

@Injectable()
export class ToursWeatherService extends BaseServiceAbstract<TourWeather> {
    constructor(
        @Inject('TourWeatherRepositoryInterface')
        private readonly main_repository: TourWeatherRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory

    ) {
        super(main_repository);
    }

    async findWeatherByTourId(id: IdMongodb, options) {
        return this.main_repository.findAll({ tourId: id }, null, options);
    }
}
