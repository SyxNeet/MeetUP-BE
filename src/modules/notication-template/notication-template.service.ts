import { ImageDtoType } from '@modules/shared/dto/image.dto';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { QueryOptions } from 'mongoose';
import { I18nContext } from 'nestjs-i18n';
import { NoticationTemplate } from '../shared/entities/notication-template.entity';
import { CreateNoticationTemplateDto } from './dto/create-notication-template.dto';
import { CMSGetNoticationTemplateDto } from './dto/req.notication-template.dto';
import { NoticationTemplateRepositoryInterface } from './interfaces/notication-template.interface';
import { RabbitMqService } from '@modules/rabbitmq/rabbitmq.service';

@Injectable()
export class NoticationTemplateService extends BaseServiceAbstract<NoticationTemplate> {
	constructor(
		@Inject('NoticationTemplateRepositoryInterface')
		private readonly main_repository: NoticationTemplateRepositoryInterface,
		private readonly configService: ConfigService,
		private readonly rabbitMqService: RabbitMqService,
		@Inject(CACHE_MANAGER)
		private cacheService: Cache,
	) {
		super(main_repository);
	}

	async getAll(query: CMSGetNoticationTemplateDto, user) {
		const lang = I18nContext.current().lang;
		const { page, limit, name, ...filter } = query;
		let filterData: any = {
			...filter
		}
		if (query?.name) {
			filterData.name = { $regex: new RegExp(query?.name, 'i') }
		}

		let data = [];
		let options: QueryOptions<NoticationTemplate> = {
			skip: page > 0 ? (page - 1) * limit : 0,
			limit: limit,
			sort: {
				created_at: -1,
			}
		}
		const dataList = await this.main_repository.findAll(filterData, null, options);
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

	async createModify(create_dto: CreateNoticationTemplateDto, user): Promise<NoticationTemplate> {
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
			const { images, ...createDto } = create_dto
			const tour = await this.main_repository.create({
				...createDto,
			});
			if (tour?._id) {
				await this.rabbitMqService.addQueueExchanges("notication", "send-notication", tour._id)
			}
			return await this.genContent(tour._id, lang);

		} catch (error) {
			throw error;
		}
	}

	async update(id: IdMongodb, update_dto) {
		try {
			const lang = I18nContext.current().lang;
			const { images, ...createDto } = update_dto
			let dataUpdate: any = {};
			if (update_dto?.images) {
				dataUpdate.images = images?._id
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

	async sendNoti(id: IdMongodb) {
		try {
			const notiInfo = await this.main_repository.findOneById(id)
			if (notiInfo?._id) {
				await this.rabbitMqService.addQueueExchanges("notication", "send-notication", notiInfo._id)
			}
			return true;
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

	async serviceDelteNoticationTemplate(id: IdMongodb, user) {
		const checkNoticationTemplate = await this.main_repository.findOneByCondition({
			product_id: id,
			customer_id: user?.id
		});
		if (checkNoticationTemplate) {
			this.main_repository.permanentlyDelete(checkNoticationTemplate._id);
			return {
				status: true,
				messager: "Delete bookmark success"
			}
		} else {
			throw new NotFoundException();
		}
	}

	async serviceCheckNoticationTemplate(id: IdMongodb, user) {
		if (user == undefined) {
			return false
		}
		const checkNoticationTemplate = await this.main_repository.findOneByCondition({
			product_id: id,
			customer_id: user?.id
		});
		if (checkNoticationTemplate) {
			return true;
		} else {
			return false
		}
	}


	async genContent(id: IdMongodb, lang: string) {
		const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
		const tour_before: any = await this.main_repository.findOneById(id);
		const content_detail = tour_before.toJSON();
		return {
			...content_detail,
			images: content_detail?.images ? new ImageDtoType(content_detail?.images) : content_detail?.images,
		};
	}

}
