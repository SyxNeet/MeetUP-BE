import { Inject, Injectable, NotFoundException, BadRequestException, Catch } from '@nestjs/common';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { GiftRepositoryInterface } from './interfaces/gift.interface';
import { Gift } from '../../../shared/entities/gift.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ConfigService } from '@nestjs/config';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { I18nContext } from 'nestjs-i18n';
import { ResTourStyleList } from '@modules/app/dto/res.search.dto';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { CreateGiftDto } from './dto/create-gift.dto';
import { ImageDtoType } from '@modules/shared/dto/image.dto';
import { CMSGetGiftDto } from './dto/req.gift.dto';
import { QueryOptions } from 'mongoose';
import { ResLocationItem } from '@modules/locations/dto/res.location.dto';
import { ResGiftTourItem } from './dto/res.gift.dto';
@Injectable()
export class GiftService extends BaseServiceAbstract<Gift> {
	constructor(
		@Inject('GiftRepositoryInterface')
		private readonly main_repository: GiftRepositoryInterface,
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

	async getAll(query: CMSGetGiftDto, user) {
		const lang = I18nContext.current().lang;
		const { page, limit, ...filter } = query;
		let data = [];
		let options: QueryOptions<Gift> = {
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

	async createModify(create_dto: CreateGiftDto, user): Promise<Gift> {
		try {
			// let user_role = await this.user_roles_service.findOneByCondition({
			//   name: USER_ROLE.USER,
			// });
			// if (!user_role) {
			//   user_role = await this.user_roles_service.create({
			//     name: USER_ROLE.USER,
			//   });
			// }
			const lang = I18nContext.current().lang;
			const { name, description, locationId, tourId, images, ...createDto } = create_dto
			const tour = await this.main_repository.create({
				...createDto,
				images: images.map(item => item._id),
				tourId: tourId.map(item => item._id),
				locationId: locationId.map(item => item._id),
				content: {
					[lang]: {
						name,
						description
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
			const { name, description, tourId, locationId, images, ...createDto } = update_dto
			let dataUpdate: any = {};
			if (update_dto?.images) {
				dataUpdate.images = images.map(item => item._id)
			}
			if (update_dto?.name) {
				dataUpdate[`content.${lang}.name`] = name
			}
			if (update_dto?.description) {
				dataUpdate[`content.${lang}.description`] = description
			}
			if (update_dto?.tourId) {
				dataUpdate[`tourId`] = tourId.map(item => item._id)
			}
			if (update_dto?.locationId) {
				dataUpdate[`locationId`] = locationId.map(item => item._id)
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

	async serviceAddGift(id: IdMongodb, user) {
		const checkProduct = await this.tour_repository.findOneById(id);
		if (checkProduct) {
			const checkGift = await this.main_repository.findOneByCondition({
				product_id: id,
				customer_id: user?.id
			});
			if (checkGift) {
				throw new BadRequestException({
					status: false,
					code: "exist",
					messager: "Exist bookmark"
				});
			} else {
				this.main_repository.create({
					product_id: id,
					customer_id: user?.id
				});
				return {
					status: true,
					messager: "Gift success"
				}
			}
		} else {
			throw new NotFoundException();
		}
	}

	async serviceGetGift(query, user, other) {
		const { curency } = other
		const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
		const lang = I18nContext.current().lang;
		const curency_setting = await this.curency_service.serviceGetOne(curency);
		const { limit, page, sort, sortBy } = query;
		let options: any = {
			skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
			limit: parseInt(limit),
			sort: {
				[sortBy ? sortBy : "created_at"]: sort == "ASC" ? 1 : -1
			}
		}

		const data = await this.main_repository.findAll({
			customer_id: user?.id
		}, null, options);
		let dataItems = [];
		for (let index = 0; index < data.items.length; index++) {
			const item: any = data.items[index];
			const [weatherData, listPrice, bookmark] = await Promise.all([
				this.weather_service.getTourWeatherById(item?.product_id?._id),
				this.price_service.findByLangAndTourId(item?.product_id?._id),
				this.serviceCheckGift(item?.product_id?._id, user)
			])
			let minPrice = 0;
			for await (const item of listPrice) {
				if (item?.price < minPrice || minPrice == 0) {
					minPrice = item?.price;
				}
			}

			dataItems.push(new ResTourStyleList(item?.product_id as any, lang, default_lang, {
				weather: weatherData,
				curency: curency_setting,
				price: minPrice,
				bookmark
			}))
		}

		return {
			count: data.count,
			items: dataItems,
		}
	}

	async serviceDelteGift(id: IdMongodb, user) {
		const checkGift = await this.main_repository.findOneByCondition({
			product_id: id,
			customer_id: user?.id
		});
		if (checkGift) {
			this.main_repository.permanentlyDelete(checkGift._id);
			return {
				status: true,
				messager: "Delete bookmark success"
			}
		} else {
			throw new NotFoundException();
		}
	}

	async serviceCheckGift(id: IdMongodb, user) {
		if (user == undefined) {
			return false
		}
		const checkGift = await this.main_repository.findOneByCondition({
			product_id: id,
			customer_id: user?.id
		});
		if (checkGift) {
			return true;
		} else {
			return false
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
			images: content_detail?.images ? content_detail?.images.map(item => new ImageDtoType(item)) : content_detail?.images,
			tourId: content_detail?.tourId ? content_detail?.tourId.map(item => new ResGiftTourItem(item, lang, default_lang)) : [],
			locationId: content_detail?.locationId ? content_detail?.locationId.map(item => new ResLocationItem(item, lang, default_lang)) : [],
			name: content_detail_lang?.name,
			description: content_detail_lang?.description,
			price: content_detail?.price,
		};
	}

}
