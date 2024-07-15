import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { CreateVendorDto } from './dto/create-tour-type.dto';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { UpdateVendorDto } from './dto/update-tour-type.dto';
import { Vendor } from './entities/vendor.entity';
import { VendorRepositoryInterface } from './interfaces/vendor.interface';
import { VendorListDto } from './dto/vendor-list.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model, QueryOptions } from 'mongoose';
import { I18nContext } from 'nestjs-i18n';
import { ConfigService } from '@nestjs/config';
import { uid } from 'uid';
import { ResVendorDto } from './dto/res.vendor.dto';

@Injectable()
export class VendorService extends BaseServiceAbstract<Vendor> {
  constructor(
    @Inject('VendorRepositoryInterface')
    private readonly main_repository: VendorRepositoryInterface,
    private caslAbilityFactory: CaslAbilityFactory,
    private readonly configService: ConfigService,
    @InjectModel(Vendor.name)
    protected vendorModel: Model<Vendor>,
  ) {
    super(main_repository);
  }

  async findAllVendor(query: VendorListDto) {
    // const pipeline: any = [
    //   {
    //     $lookup: {
    //       from: 'tours',
    //       localField: '_id',
    //       foreignField: 'vendorId',
    //       as: 'tours',
    //     },
    //   },
    // ];
    // const listVendor = await this.vendorModel.aggregate(pipeline);
    const lang = I18nContext.current().lang;
    const { page, limit, ...filter } = query;
    let data = [];
    let options: QueryOptions<Location> = {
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

  async findOneById(id: IdMongodb) {
    const lang = I18nContext.current().lang;
    const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
    const data = await this.main_repository.findOneById(id);

    return new ResVendorDto(data, lang, default_lang);
  }

  async create(create_dto: CreateVendorDto): Promise<Vendor> {
    try {
      const tour = await this.main_repository.create({ ...create_dto, code: uid(6) });
      return tour as Vendor;
    } catch (error) {
      throw error;
    }
  }

  async update_by(id: IdMongodb, update_dto: UpdateVendorDto, user) {
    try {
      const ability = this.caslAbilityFactory.createForUser(user);
      const tour = await this.main_repository.findOneById(id);
      const tour_check = new Vendor();
      tour_check.author = tour.author;
      if (ability.can(Action.Update, tour_check)) {
        return this.main_repository.update(id, update_dto as any);
      } else {
        throw new BadRequestException('Wrong permission!!', 'not-permission');
      }
      // const tour = await this.main_repository.create(create_dto);
      // return tour as Vendor;
    } catch (error) {
      throw error;
    }
  }

  async delete(id: IdMongodb, user) {
    try {
      const ability = this.caslAbilityFactory.createForUser(user);
      const tour = await this.main_repository.findOneById(id);
      const tour_check = new Vendor();
      tour_check.author = tour.author;
      if (ability.can(Action.Delete, tour_check)) {
        return this.main_repository.softDelete(id);
      } else {
        throw new BadRequestException('Wrong permission!!', 'not-permission');
      }
    } catch (error) {
      throw error;
    }
  }

  async permanentlyDelete(id: IdMongodb, user) {
    try {
      const ability = this.caslAbilityFactory.createForUser(user);
      const tour = await this.main_repository.findOneById(id);
      const tour_check = new Vendor();
      tour_check.author = tour.author;
      if (ability.can(Action.PerDelete, tour_check)) {
        return this.main_repository.permanentlyDelete(id);
      } else {
        throw new BadRequestException('Wrong permission!!', 'not-permission');
      }
    } catch (error) {
      throw error;
    }
  }

  async genContent(id: IdMongodb, lang: string) {
    const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
    const tour_before: any = await this.main_repository.findOneById(id);
    return new ResVendorDto(tour_before, lang, default_lang);
  }
}
