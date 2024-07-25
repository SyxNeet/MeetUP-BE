import { Inject, Injectable, NotFoundException, BadRequestException, Catch } from '@nestjs/common';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { NewRepositoryInterface } from './interfaces/new.interface';
import { New } from '../shared/entities/new.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ConfigService } from '@nestjs/config';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { I18nContext } from 'nestjs-i18n';
import { ResTourStyleList } from '@modules/app/dto/res.search.dto';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { CreateNewDto } from './dto/create-new.dto';
import { ImageDtoType } from '@modules/shared/dto/image.dto';
import { CMSGetNewDto } from './dto/req.new.dto';
import { QueryOptions } from 'mongoose';
import { ResCategoryItem } from '@modules/categories/dto/res.category.dto';
import { ResLocationItem } from '@modules/locations/dto/res.location.dto';
import * as dayjs from 'dayjs';

@Injectable()
export class NewService extends BaseServiceAbstract<New> {
	constructor(
		@Inject('NewRepositoryInterface')
		private readonly main_repository: NewRepositoryInterface,
		private readonly configService: ConfigService,
		private readonly curency_service: CurencyService,
		private readonly price_service: TourPriceService,
		private readonly weather_service: ToursWeatherService,
		@Inject(CACHE_MANAGER)
		private cacheService: Cache,
	) {
		super(main_repository);
	}

	async getAll(query: CMSGetNewDto, user) {
		const lang = I18nContext.current().lang;
		const { page, limit, ...filter } = query;
		let data = [];
		let options: QueryOptions<New> = {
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

	async createModify(create_dto: CreateNewDto, user): Promise<New> {
		try {
			const lang = I18nContext.current().lang;
			const { name, description, images, ...createDto } = create_dto
			const tour = await this.main_repository.create({
				...createDto,
				content: {
					[lang]: {
						name: name,
						description: description,
					}
				},
			});

			return await this.genContent(tour._id, lang);
		} catch (error) {
			throw error;
		}
	}

	async update(id: IdMongodb, update_dto) {
		try {
			const lang = I18nContext.current().lang;
			const { name, description, images, ...createDto } = update_dto
			let dataUpdate: any = {};
			if (update_dto?.images) {
				dataUpdate.images = images?._id
			}
			if (update_dto?.name) {
				dataUpdate[`content.${lang}.name`] = name
			}
			if (update_dto?.description) {
				dataUpdate[`content.${lang}.description`] = description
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
			categoryId: content_detail?.categoryId ? new ResCategoryItem(content_detail.categoryId, lang, default_lang) : null,
			locationId: content_detail?.locationId ? content_detail?.locationId.map(item => new ResLocationItem(item, lang, default_lang)) : [],
			name: content_detail_lang?.name,
			description: content_detail_lang?.description,
		};
	}

}
