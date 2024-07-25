import { CurencyService } from '@modules/curency/curency.service';
import { ImageDtoType } from '@modules/shared/dto/image.dto';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { QueryOptions } from 'mongoose';
import { I18nContext } from 'nestjs-i18n';
import { Category } from '../shared/entities/categories.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CMSGetCategoryDto } from './dto/req.category.dto';
import { CategoryRepositoryInterface } from './interfaces/category.interface';
@Injectable()
export class CategoryService extends BaseServiceAbstract<Category> {
	constructor(
		@Inject('CategoryRepositoryInterface')
		private readonly main_repository: CategoryRepositoryInterface,
		private readonly configService: ConfigService,
		private readonly curency_service: CurencyService,
		private readonly price_service: TourPriceService,
		private readonly weather_service: ToursWeatherService,
		@Inject(CACHE_MANAGER)
		private cacheService: Cache,
	) {
		super(main_repository);
	}

	async getAll(query: CMSGetCategoryDto, user) {
		const lang = I18nContext.current().lang;
		const { page, limit, ...filter } = query;
		let data = [];
		let options: QueryOptions<Category> = {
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

	async createModify(create_dto: CreateCategoryDto, user): Promise<Category> {
		try {
			const lang = I18nContext.current().lang;
			const { name, lat, long, images, ...createDto } = create_dto
			const tour = await this.main_repository.create({
				...createDto,
				images: images._id,
				location: {
					"type": "Point",
					"coordinates": [
						long,
						lat
					]
				},
				content: {
					[lang]: {
						name: name,
					}
				},
				author: user?._id
				//   role: user_role,
			});

			return await this.genContent(tour._id, lang);
		} catch (error) {
			throw error;
		}
	}

	async update(id: IdMongodb, update_dto) {
		try {
			const lang = I18nContext.current().lang;
			const { name, lat, long, images, ...createDto } = update_dto
			let dataUpdate: any = {};
			if (update_dto?.images) {
				dataUpdate.images = images?._id
			}
			if (update_dto?.name) {
				dataUpdate[`content.${lang}.name`] = name
			}
			if (update_dto?.lat && update_dto?.long) {
				dataUpdate[`location.coordinates`] = [long, lat]
			}
			const tour = await this.main_repository.update(id, {
				...createDto,
				...dataUpdate,
			});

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

	async genContent(id: IdMongodb, lang: string) {
		const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
		const tour_before: any = await this.main_repository.findOneById(id);
		const content_detail = tour_before.toJSON();
		let content_detail_lang: any = {};
		if (lang == default_lang) {
			content_detail_lang = content_detail?.content.hasOwnProperty(`${lang}`) ? content_detail?.content[`${lang}`] : {};
		} else {
			content_detail_lang = content_detail?.content.hasOwnProperty(`${lang}`) ? content_detail?.content[`${lang}`] : content_detail?.content[`${default_lang}`];
		}
		return {
			...content_detail,
			images: content_detail?.images ? new ImageDtoType(content_detail?.images) : content_detail?.images,
			name: content_detail_lang?.name,
			long: content_detail?.location?.coordinates[0],
			lat: content_detail?.location?.coordinates[1]
		};
	}

}
