import { ImageDtoType } from '@modules/shared/dto/image.dto';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { QueryOptions } from 'mongoose';
import { I18nContext } from 'nestjs-i18n';
import { Notication } from '../shared/entities/notication.entity';
import { CreateNoticationDto } from './dto/create-notication.dto';
import { CMSGetNoticationDto } from './dto/req.notication.dto';
import { NoticationRepositoryInterface } from './interfaces/notication.interface';
import { NoticationTemplateRepositoryInterface } from '@modules/notication-template/interfaces/notication-template.interface';
import { UsersRepositoryInterface } from '@modules/users/interfaces/users.interface';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { EStatus } from '@modules/shared/enums/status.enum';
@Injectable()
export class NoticationService extends BaseServiceAbstract<Notication> {
  constructor(
    @Inject('NoticationRepositoryInterface')
    private readonly main_repository: NoticationRepositoryInterface,
    @Inject('NoticationTemplateRepositoryInterface')
    private readonly templateRepository: NoticationTemplateRepositoryInterface,
    @Inject('UsersRepositoryInterface')
    private readonly usersRepository: UsersRepositoryInterface,
    private readonly configService: ConfigService,
    @Inject(CACHE_MANAGER)
    private cacheService: Cache,
  ) {
    super(main_repository);
  }

  async getAll(query: CMSGetNoticationDto, user) {
    const lang = I18nContext.current().lang;
    const { page, limit, name, ...filter } = query;
    let filterData: any = {
      ...filter,
    };
    if (query?.name) {
      filterData.title = { $regex: new RegExp(query?.name, 'i') };
    }

    let data = [];
    let options: QueryOptions<Notication> = {
      skip: page > 0 ? (page - 1) * limit : 0,
      limit: limit,
      sort: {
        created_at: -1,
      },
    };
    const dataList = await this.main_repository.findAll(
      filterData,
      null,
      options,
    );
    if (dataList) {
      for await (const index of dataList.items) {
        const info = await this.genContent(index?._id, lang);
        data.push(info);
      }
    }
    return {
      count: dataList?.count,
      items: data,
    };
  }

  async createModify(
    create_dto: CreateNoticationDto,
    user,
  ): Promise<Notication> {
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
      const { images, ...createDto } = create_dto;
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
      const { images, ...createDto } = update_dto;
      let dataUpdate: any = {};
      if (update_dto?.images) {
        dataUpdate.images = images?._id;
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

  async serviceDelteNotication(id: IdMongodb, user) {
    const checkNotication = await this.main_repository.findOneByCondition({
      product_id: id,
      customer_id: user?.id,
    });
    if (checkNotication) {
      this.main_repository.permanentlyDelete(checkNotication._id);
      return {
        status: true,
        messager: 'Delete bookmark success',
      };
    } else {
      throw new NotFoundException();
    }
  }

  async serviceCheckNotication(id: IdMongodb, user) {
    if (user == undefined) {
      return false;
    }
    const checkNotication = await this.main_repository.findOneByCondition({
      product_id: id,
      customer_id: user?.id,
    });
    if (checkNotication) {
      return true;
    } else {
      return false;
    }
  }

  async genContent(id: IdMongodb, lang: string) {
    const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
    const tour_before: any = await this.main_repository.findOneById(id);
    const content_detail = tour_before.toJSON();
    return {
      ...content_detail,
      images: content_detail?.images
        ? new ImageDtoType(content_detail?.images)
        : content_detail?.images,
    };
  }

  @RabbitSubscribe({
    exchange: 'notication',
    routingKey: 'send-notication',
    queue: 'send-notication',
  })
  async handleEmailNewOrder(msg) {
    try {
      const orderInfo = await this.templateRepository.findOneById(msg);
      let datainsert: any[] = [];
      if (orderInfo?._id) {
        await this.templateRepository.update(orderInfo?._id, {
          is_status: EStatus.sending,
        });
        const listUser = await this.usersRepository.findAllNoCount({
          deleted_at: null,
        });
        for await (const item of listUser) {
          // datainsert.push({
          // 	userId: item._id,
          // 	is_status: true,
          // 	is_read: false,
          // 	content: orderInfo?.content,
          // 	type: 'all',
          // 	title: orderInfo.name,
          // 	images: orderInfo.images
          // })
          await this.main_repository.create({
            userId: item._id,
            is_status: true,
            is_read: false,
            content: orderInfo?.description,
            type: 'all',
            title: orderInfo.name,
            images: orderInfo.images,
            templateId: orderInfo?._id,
          });
        }
        await this.templateRepository.update(orderInfo?._id, {
          is_status: EStatus.sended,
        });
      }
      // return new Nack(true);
      console.log('Done Notication: ', msg);
      return true;
    } catch (error) {
      console.log('error', error);
      return false;
    }
  }
}
