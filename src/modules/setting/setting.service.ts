import { Inject, Injectable, NotFoundException, BadRequestException, Catch } from '@nestjs/common';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { SettingRepositoryInterface } from './interfaces/setting.interface';
import { Setting } from '../shared/entities/setting.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ConfigService } from '@nestjs/config';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { I18nContext } from 'nestjs-i18n';
import { ResTourStyleList } from '@modules/app/dto/res.search.dto';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { CreateSettingDto } from './dto/create-setting.dto';
import { ImageDtoType } from '@modules/shared/dto/image.dto';
import { CMSGetSettingDto } from './dto/req.setting.dto';
import { QueryOptions } from 'mongoose';
@Injectable()
export class SettingService extends BaseServiceAbstract<Setting> {
	constructor(
		@Inject('SettingRepositoryInterface')
		private readonly main_repository: SettingRepositoryInterface,
		@Inject('ToursRepositoryInterface')
		private readonly tour_repository: ToursRepositoryInterface,
		private readonly configService: ConfigService,
		private readonly curency_service: CurencyService,
		private readonly price_service: TourPriceService,
		private readonly weather_service: ToursWeatherService,
		@Inject(CACHE_MANAGER)
		private cacheService: Cache,
	) {
		super(main_repository);
	}

	async getAll(query: CMSGetSettingDto, user) {
		const lang = I18nContext.current().lang;
		const { page, limit, ...filter } = query;
		let data = [];
		let options: QueryOptions<Setting> = {
			skip: page > 0 ? (page - 1) * limit : 0,
			limit: limit,
			sort: {
				created_at: -1,
			}
		}
		const dataList = await this.main_repository.findAll({}, null, options);
		if (dataList) {
			for await (const index of dataList.items) {
				const info = await this.genContent(index?._id, lang)
				data.push(info);
			}
		}
		return {
			count: dataList?.count,
			items: data
		};
	}

	async update(id: IdMongodb, update_dto) {
		try {
			const lang = I18nContext.current().lang;
			const tour = await this.main_repository.update(id, update_dto);
			await this.cacheService.del(`home-setting`);
			return await this.genContent(tour._id, lang);
		} catch (error) {
			throw error;
		}
	}

	async findOne(id: IdMongodb) {
		try {
			const lang = I18nContext.current().lang;
			return await this.genContent(id, lang);
		} catch (error) {
			throw error;
		}
	}

	async serviceGetSetting(id: IdMongodb) {
		return this.main_repository.findOneById(id);
	}


	async genContent(id: IdMongodb, lang: string) {
		const tour_before: any = await this.main_repository.findOneById(id);
		return tour_before;
	}

}
