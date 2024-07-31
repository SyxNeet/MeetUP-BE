import { ResLocationItem } from '@modules/locations/dto/res.location.dto';
import { ImageDtoType } from '@modules/shared/dto/image.dto';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { QueryOptions } from 'mongoose';
import { I18nContext } from 'nestjs-i18n';
import { Wifi } from '../../../shared/entities/wifi.entity';
import { CreateWifiDto } from './dto/create-wifi.dto';
import { SearchWifiDto } from './dto/req.wifi.dto';
import { ResWifiTourItem } from './dto/res.wifi.dto';
import { WifiRepositoryInterface } from './interfaces/wifi.interface';
@Injectable()
export class WifiService extends BaseServiceAbstract<Wifi> {
	constructor(
		@Inject('WifiRepositoryInterface')
		private readonly main_repository: WifiRepositoryInterface,
		private readonly configService: ConfigService,
		@Inject(CACHE_MANAGER)
		private cacheService: Cache,
	) {
		super(main_repository);
	}

	async getAll(query: SearchWifiDto, user) {
		const lang = I18nContext.current().lang;
		const { page, limit, ...filter } = query;
		let data = [];
		let options: QueryOptions<Wifi> = {
			skip: page > 0 ? (page - 1) * limit : 0,
			limit: limit,
			sort: {
				created_at: -1,
			}
		}
		const dataList = await this.main_repository.findAll({}, null, options);
		return dataList;
	}

	async createModify(create_dto: CreateWifiDto, user): Promise<Wifi> {
		try {
			const lang = I18nContext.current().lang;
			const tour = await this.main_repository.create(create_dto);
			return this.main_repository.findOneById(tour._id);
		} catch (error) {
			throw error;
		}
	}

	async update(id: IdMongodb, update_dto) {
		try {
			await this.main_repository.update(id, update_dto);
			return this.main_repository.findOneById(id);
		} catch (error) {
			throw error;
		}
	}

	async findOne(id: IdMongodb) {
		try {
			return this.main_repository.findOneById(id);
		} catch (error) {
			throw error;
		}
	}

	async remove(id: IdMongodb) {
		try {
			return this.main_repository.softDelete(id);
		} catch (error) {
			throw error;
		}
	}
}
