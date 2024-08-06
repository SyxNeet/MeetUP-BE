import { ImageDtoType } from '@modules/shared/dto/image.dto';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { QueryOptions } from 'mongoose';
import { I18nContext } from 'nestjs-i18n';
import { EmailTemplate } from '@modules/shared/entities/email-template.entity';
import { CreateEmailTemplateDto } from './dto/create-email-template.dto';
import { CMSGetEmailTemplateDto } from './dto/req.email-template.dto';
import { EmailTemplateRepositoryInterface } from './interfaces/email-template.interface';
@Injectable()
export class EmailTemplateService extends BaseServiceAbstract<EmailTemplate> {
	constructor(
		@Inject('EmailTemplateRepositoryInterface')
		private readonly main_repository: EmailTemplateRepositoryInterface,
		private readonly configService: ConfigService,
		@Inject(CACHE_MANAGER)
		private cacheService: Cache,
	) {
		super(main_repository);
	}

	async getAll(query: CMSGetEmailTemplateDto, user) {
		const lang = I18nContext.current().lang;
		const { page, limit, name, ...filter } = query;
		let filterData: any = {
			...filter
		}
		if (query?.name) {
			filterData.name = { $regex: new RegExp(query?.name, 'i') }
		}

		let data = [];
		let options: QueryOptions<EmailTemplate> = {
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

	async createModify(create_dto: CreateEmailTemplateDto, user): Promise<EmailTemplate> {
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
			const { ...createDto } = create_dto
			const tour = await this.main_repository.create({
				...createDto,
			});

			return await this.genContent(tour._id, lang);
		} catch (error) {
			throw error;
		}
	}

	async update(id: IdMongodb, update_dto) {
		try {
			const lang = I18nContext.current().lang;
			const { ...createDto } = update_dto
			let dataUpdate: any = {};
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

	async serviceDelteEmailTemplate(id: IdMongodb, user) {
		const checkEmailTemplate = await this.main_repository.findOneByCondition({
			product_id: id,
			customer_id: user?.id
		});
		if (checkEmailTemplate) {
			this.main_repository.permanentlyDelete(checkEmailTemplate._id);
			return {
				status: true,
				messager: "Delete bookmark success"
			}
		} else {
			throw new NotFoundException();
		}
	}

	async serviceCheckEmailTemplate(id: IdMongodb, user) {
		if (user == undefined) {
			return false
		}
		const checkEmailTemplate = await this.main_repository.findOneByCondition({
			product_id: id,
			customer_id: user?.id
		});
		if (checkEmailTemplate) {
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
