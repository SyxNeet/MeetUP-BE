import { Inject, Injectable, NotFoundException, BadRequestException, Catch } from '@nestjs/common';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { LocationRepositoryInterface } from './interfaces/location.interface';
import { Location } from '../shared/entities/location.entity';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ConfigService } from '@nestjs/config';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { I18nContext } from 'nestjs-i18n';
import { ResTourByTravelType } from '@modules/app/dto/res.search.dto';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import { CreateLocationDto } from './dto/create-location.dto';
@Injectable()
export class LocationService extends BaseServiceAbstract<Location> {
	constructor(
		@Inject('LocationRepositoryInterface')
		private readonly main_repository: LocationRepositoryInterface,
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

	async createModify(create_dto: CreateLocationDto, user): Promise<Location> {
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
            const { name,  location, images, ...createDto } = create_dto
            const tour = await this.main_repository.create({
                ...createDto,
                images: images.map(item => item._id),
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

	async findOne(id: IdMongodb) {
		try {
			const lang = I18nContext.current().lang;
			return await this.genContent(id, lang);

		} catch (error) {
			throw error;
		}
	}

	async serviceAddLocation(id: IdMongodb, user) {
		const checkProduct = await this.tour_repository.findOneById(id);
		if (checkProduct) {
			const checkLocation = await this.main_repository.findOneByCondition({
				product_id: id,
				customer_id: user?.id
			});
			if (checkLocation) {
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
					messager: "Location success"
				}
			}
		} else {
			throw new NotFoundException();
		}
	}

	async serviceGetLocation(query, user, other) {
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
				this.serviceCheckLocation(item?.product_id?._id, user)
			])
			let minPrice = 0;
			for await (const item of listPrice) {
				if (item?.price < minPrice || minPrice == 0) {
					minPrice = item?.price;
				}
			}

			dataItems.push(new ResTourByTravelType(item?.product_id as any, lang, default_lang, {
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

	async serviceDelteLocation(id: IdMongodb, user) {
		const checkLocation = await this.main_repository.findOneByCondition({
			product_id: id,
			customer_id: user?.id
		});
		if (checkLocation) {
			this.main_repository.permanentlyDelete(checkLocation._id);
			return {
				status: true,
				messager: "Delete bookmark success"
			}
		} else {
			throw new NotFoundException();
		}
	}

	async serviceCheckLocation(id: IdMongodb, user) {
		if (user == undefined) {
			return false
		}
		const checkLocation = await this.main_repository.findOneByCondition({
			product_id: id,
			customer_id: user?.id
		});
		if (checkLocation) {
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
			name: content_detail_lang?.name,
		};
	}

}
