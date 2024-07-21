import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { OrderRepositoryInterface } from './interfaces/order.interface';
import { CurencyService } from '@modules/curency/curency.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { TourServiceService } from '@modules/tour-service/tour-service.service';
import { ToursService } from '@modules/tours/tours.service';
import { ConfigService } from '@nestjs/config';
import { createHash, createHmac } from 'crypto';
import { I18nContext } from 'nestjs-i18n';
import { ImageDtoType } from '@modules/shared/dto/image.dto';
import { GiftRepositoryInterface } from '@modules/shared/interfaces/gift.interface';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ListOrderDto } from './dto/list-order.dto';
import * as dayjs from 'dayjs';
import { Order } from '@modules/shared/entities/order.entity';

@Injectable()
export class OrderService extends BaseServiceAbstract<Order> {
  constructor(
    @Inject('OrderRepositoryInterface')
    private readonly main_repository: OrderRepositoryInterface,
    @Inject('GiftRepositoryInterface')
    private readonly gift_repository: GiftRepositoryInterface,
    private caslAbilityFactory: CaslAbilityFactory,
    private curency_service: CurencyService,
    private tourPrice_service: TourPriceService,
    private tourService_service: TourServiceService,
    private tour_service: ToursService,
    private config_service: ConfigService,
    @InjectModel(Order.name)
    protected orderModel: Model<Order>,
  ) {
    super(main_repository);
  }

  async findAllOrder(query: ListOrderDto) {
    const { offset, limit, search, dateFrom, dateTo } = query;
    let to, from;

    if (!dateFrom && !!dateTo) {
      to = dateTo;
      from = dayjs(dateTo).startOf('month').format('YYYY-MM-DD');
    }
    if (!!dateFrom && !dateTo) {
      from = dateFrom;
      to = dayjs(dateFrom).endOf('month').format('YYYY-MM-DD');
    }
    if (!!dateFrom && !!dateTo) {
      to = dateTo;
      from = dateFrom;
    }
    // if (!dateFrom && !dateTo) {
    //   to = dayjs().endOf('month').format('YYYY-MM-DD');
    //   from = dayjs().startOf('month').format('YYYY-MM-DD');
    // }

    const pipeline: any = [
      {
        $lookup: {
          from: 'users',
          localField: 'customer_id',
          foreignField: '_id',
          as: 'customer',
        },
      },
      {
        $unwind: {
          path: '$customer',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: 'tours',
          localField: 'product_id',
          foreignField: '_id',
          as: 'tours',
        },
      },
      {
        $unwind: {
          path: '$tours',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $lookup: {
          from: 'vendors',
          localField: 'tours.vendorId',
          foreignField: '_id',
          as: 'vendors',
        },
      },
      {
        $unwind: {
          path: '$vendors',
          preserveNullAndEmptyArrays: true,
        },
      },
      {
        $project: {
          'customer.fullName': {
            $concat: ['$customer.first_name', ' ', '$customer.last_name'],
          },
          'customer.email': '$customer.email',
          'customer.phone': '$customer.phone',
          pax: { $sum: '$line_item.quality' },
          price: 1,
          date: 1,
          status: true,
          created_at: 1,
          vendors: 1,
        },
      },
      {
        $match: {
          $or: [
            { 'customer.fullName': { $regex: new RegExp(search, 'i') } },
            { 'customer.email': { $regex: new RegExp(search, 'i') } },
            { 'customer.phone': { $regex: new RegExp(search, 'i') } },
          ],
        },
      },
    ];
    let pipelineData: any = [];
    let pipelineCount: any = [];

    if (from && to) {
      pipeline.push({
        $match: {
          date: {
            $gte: from,
            $lte: to,
          },
        },
      });
    }

    pipelineData = [
      ...pipeline,
      {
        $skip: (Number(offset) - 1) * Number(limit),
      },
      {
        $limit: Number(limit),
      },
    ];

    pipelineCount = [
      ...pipeline,
      {
        $count: 'total',
      },
    ];

    const [listOrder, count] = await Promise.all([
      this.orderModel.aggregate(pipelineData),
      this.orderModel.aggregate(pipelineCount),
    ]);

    return {
      count: count[0].total || 0,
      items: listOrder,
    };
  }

  async createBy(
    idTour: IdMongodb,
    create_dto: CreateOrderDto,
    user,
  ): Promise<Order> {
    // let user_role = await this.user_roles_service.findOneByCondition({
    //   name: USER_ROLE.USER,
    // });
    // if (!user_role) {
    //   user_role = await this.user_roles_service.create({
    //     name: USER_ROLE.USER,
    //   });
    // }
    const tour = await this.main_repository.create({
      ...create_dto,
      ...{
        author: user._id,
      },
      //   role: user_role,
    });
    return tour;
  }

  async update_by(id: IdMongodb, update_dto: UpdateOrderDto, user) {
    try {
      const ability = this.caslAbilityFactory.createForUser(user);
      const tour = await this.main_repository.findOneById(id);
      const tour_check = new Order();
      // tour_check.author = tour.author;
      // if (ability.can(Action.Update, tour_check)) {
      // return this.main_repository.update(id, update_dto);
      // } else {
      //     throw new BadRequestException('Wrong permission!!', 'not-permission');
      // }
    } catch (error) {
      throw error;
    }
  }

  async delete(id: IdMongodb, user) {
    try {
      const ability = this.caslAbilityFactory.createForUser(user);
      const tour = await this.main_repository.findOneById(id);
      const tour_check = new Order();
      // tour_check.author = tour.author;
      // if (ability.can(Action.Delete, tour_check)) {
      return this.main_repository.softDelete(id);
      // } else {
      //     throw new BadRequestException('Wrong permission!!', 'not-permission');
      // }
    } catch (error) {
      throw error;
    }
  }

  async permanentlyDelete(id: IdMongodb, user) {
    try {
      const ability = this.caslAbilityFactory.createForUser(user);
      const tour = await this.main_repository.findOneById(id);
      const tour_check = new Order();
      // tour_check.author = tour.author;
      // if (ability.can(Action.PerDelete, tour_check)) {
      return this.main_repository.permanentlyDelete(id);
      // } else {
      //     throw new BadRequestException('Wrong permission!!', 'not-permission');
      // }
    } catch (error) {
      throw error;
    }
  }

  async findByLangAndTourId(idTour: IdMongodb) {
    return await this.main_repository.findAllNoCount({
      tourId: idTour,
    });
  }

  async serviceCreate(create_dto: any, user): Promise<Order> {
    const tour = await this.main_repository.create({
      ...create_dto,
      ...{
        customer_id: user._id,
      },
      //   role: user_role,
    });
    return tour;
  }

  async serviceGetOne(id: IdMongodb, user): Promise<Order> {
    return this.main_repository.findOneById(id);
  }

  async serviceGetAll(user) {
    return this.main_repository.findAllNoCount({
      customer_id: user?._id,
    });
  }

  async serviceGetInfo(orderContent, other): Promise<Order> {
    const { curency, lang, default_lang } = other;
    let orderDetail: any = {
      ...orderContent,
    };

    const curency_setting = await this.curency_service.serviceGetOne(curency);
    const tourInfo = await this.tour_service.findOne(orderDetail?.product_id);
    if (tourInfo) {
      orderDetail.info = {
        ...tourInfo,
        images: tourInfo?.images ? tourInfo?.images.map((i: any) => new ImageDtoType(i)) : [],
        provider: {
          ...tourInfo?.vendorId,
          website: tourInfo?.vendorId?.website
            ? tourInfo?.vendorId?.website
            : '',
        },
        vendorId: null,
      };
    }
    if (orderDetail?.price) {
      orderDetail.price = {
        ...orderDetail.price,
        total_convert: orderDetail?.price?.total * curency_setting?.transfer,
        discount_convert:
          orderDetail?.price?.discount * curency_setting?.transfer,
      };
    }
    orderDetail.symbol = curency_setting.symbol;
    let line_item = [];
    if (orderDetail?.line_item && orderDetail?.line_item.length > 0) {
      for await (const item of orderDetail?.line_item) {
        const itemInfo = await this.tourPrice_service.findOneById(item?.id);
        let content_detail_lang: any = {};
        if (lang == default_lang) {
          content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
            ? itemInfo?.content[`${lang}`]
            : {};
        } else {
          content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
            ? itemInfo?.content[`${lang}`]
            : itemInfo?.content[`${default_lang}`];
        }
        line_item.push({
          id: item?.id,
          price: item?.price,
          price_convert: item?.price * curency_setting?.transfer,
          quality: item?.quality,
          total: item?.total,
          total_convert: item?.total * curency_setting?.transfer,
          total_cost: item?.total_cost ? item?.total_cost : 0,
          total_cost_convert:
            (item?.total_cost ? item?.total_cost : 0) *
            curency_setting?.transfer,
          discount: 0,
          name: content_detail_lang?.name,
        });
      }
    }
    orderDetail.line_item = line_item;
    let extension = [];
    if (orderDetail?.extension && orderDetail?.extension.length > 0) {
      for await (const item of orderDetail?.extension) {
        if (item?.style == 'gift') {
          const itemInfo = await this.tourService_service.findOneById(item?.id);
          let content_detail_lang: any = {};
          if (lang == default_lang) {
            content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
              ? itemInfo?.content[`${lang}`]
              : {};
          } else {
            content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
              ? itemInfo?.content[`${lang}`]
              : itemInfo?.content[`${default_lang}`];
          }
          extension.push({
            id: item?.id,
            price: item?.price,
            style: item?.type,
            quality: item?.quality,
            total: item?.total,
            discount: 0,
            name: content_detail_lang?.name,
            unit: content_detail_lang?.unit,
            price_convert: item?.price * curency_setting?.transfer,
            total_convert: item?.total * curency_setting?.transfer,
          });
        } else {
          const itemInfo = await this.gift_repository.findOneById(item?.id);
          let content_detail_lang: any = {};
          if (lang == default_lang) {
            content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
              ? itemInfo?.content[`${lang}`]
              : {};
          } else {
            content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
              ? itemInfo?.content[`${lang}`]
              : itemInfo?.content[`${default_lang}`];
          }
          extension.push({
            id: item?.id,
            style: item?.type,
            price: item?.price,
            quality: item?.quality,
            total: item?.total,
            discount: 0,
            name: content_detail_lang?.name,
            unit: content_detail_lang?.unit,
            price_convert: item?.price * curency_setting?.transfer,
            total_convert: item?.total * curency_setting?.transfer,
          });
        }
      }
    }
    orderDetail.extension = extension;

    return orderDetail;
  }

  async serviceGetPayData(orderContent, lang): Promise<Order> {
    let pay_data: any = {
      vpc_Merchant: this.config_service.get<string>('PAY_MERCHANT'),
      vpc_AccessCode: this.config_service.get<string>('PAY_ACCESSCODE'),
      vpc_MerchTxnRef: Math.floor(Date.now() / 1000),
      vpc_OrderInfo: orderContent?.code,
      vpc_Amount: orderContent?.price?.total_convert_vn * 100,
      vpc_ReturnURL:
        this.config_service.get<string>('PAY_RETURN') +
        orderContent.code +
        '/thank',
      vpc_Locale: lang == 'vn' ? 'vn' : 'en',
      vpc_Currency: 'VND',
      vpc_Version: 2,
      vpc_Command: 'pay',
      Title: 'One PAY',
      AgainLink: 'onepay.vn',
    };

    const Kiss = Object.keys(pay_data).sort();
    let pay_dataAZ: any = {};
    let stringHashData: any = '';
    let urlRedirect = 'https://mtf.onepay.vn/paygate/vpcpay.op?';
    for await (const item of Kiss) {
      pay_dataAZ[item] = pay_data[item];
      urlRedirect +=
        encodeURIComponent(item) +
        '=' +
        encodeURIComponent(pay_data[item]) +
        '&';
      if (
        pay_data[item] != null &&
        (item.substring(0, 4) == 'vpc_' || item.substring(0, 5) == 'user_')
      ) {
        stringHashData += item + '=' + pay_data[item] + '&';
      }
    }
    stringHashData = stringHashData.slice(0, -1);

    const secureSecret = this.config_service.get('PAY_SECURE_SECRET');
    const secretBinary = Buffer.from(secureSecret, 'hex');
    const vpc_SecureHash = createHmac('sha256', secretBinary)
      .update(stringHashData)
      .digest('hex');
    urlRedirect += 'vpc_SecureHash=' + vpc_SecureHash.toUpperCase();
    const responsive = {
      ...orderContent,
      pay_type: 'webview',
      pay_data: pay_dataAZ,
      pay_redirect: urlRedirect,
      pay_data_securehash: vpc_SecureHash.toUpperCase(),
    };
    return responsive;
  }

  async updateThankOrder(code, pay_data, user, other) {
    const orderId = await this.main_repository.findOneByCondition({
      code,
    });
    if (orderId && orderId?.status != 'success') {
      const default_lang = this.config_service.getOrThrow('FALLBACK_LANGUAGE');
      const lang = I18nContext.current().lang;
      const Kiss = Object.keys(pay_data).sort();

      let stringHashData: any = '';
      let urlRedirect = 'https://mtf.onepay.vn/paygate/vpcpay.op?';
      let pay_dataAZ: any = {};
      for await (const item of Kiss) {
        pay_dataAZ[item] = pay_data[item];
        if (
          pay_data[item] != null &&
          item != 'vpc_SecureHash' &&
          (item.substring(0, 4) == 'vpc_' || item.substring(0, 5) == 'user_')
        ) {
          stringHashData += item + '=' + pay_data[item] + '&';
        }
      }
      stringHashData = stringHashData.slice(0, -1);
      const secureSecret = this.config_service.get('PAY_SECURE_SECRET');
      const secretBinary = Buffer.from(secureSecret, 'hex');
      const vpc_SecureHash = createHmac('sha256', secretBinary)
        .update(stringHashData)
        .digest('hex');
      if (vpc_SecureHash.toUpperCase() == pay_data?.vpc_SecureHash) {
        if (pay_data?.vpc_TxnResponseCode == 0) {
          this.main_repository.update(orderId._id, {
            status: 'success',
            data_pay: pay_data,
          });
          return {
            message: 'success',
          };
        } else {
          this.main_repository.update(orderId._id, {
            status: 'payfail',
            data_pay: pay_data,
          });
          return {
            message: 'payfail',
          };
        }
      } else {
        throw new ForbiddenException();
      }
    } else {
      throw new NotFoundException();
    }
  }

  async updateIPNOrder(pay_data) {
    const code = pay_data.vpc_OrderInfo;
    const orderId = await this.main_repository.findOneByCondition({
      code,
    });
    if (orderId && orderId?.status != 'success') {
      const default_lang = this.config_service.getOrThrow('FALLBACK_LANGUAGE');
      const lang = I18nContext.current().lang;
      const Kiss = Object.keys(pay_data).sort();

      let stringHashData: any = '';
      let urlRedirect = 'https://mtf.onepay.vn/paygate/vpcpay.op?';
      let pay_dataAZ: any = {};
      for await (const item of Kiss) {
        pay_dataAZ[item] = pay_data[item];
        if (
          pay_data[item] != null &&
          item != 'vpc_SecureHash' &&
          (item.substring(0, 4) == 'vpc_' || item.substring(0, 5) == 'user_')
        ) {
          stringHashData += item + '=' + pay_data[item] + '&';
        }
      }
      stringHashData = stringHashData.slice(0, -1);
      const secureSecret = this.config_service.get('PAY_SECURE_SECRET');
      const secretBinary = Buffer.from(secureSecret, 'hex');
      const vpc_SecureHash = createHmac('sha256', secretBinary)
        .update(stringHashData)
        .digest('hex');
      if (vpc_SecureHash.toUpperCase() == pay_data?.vpc_SecureHash) {
        if (pay_data?.vpc_TxnResponseCode == 0) {
          this.main_repository.update(orderId._id, {
            status: 'success',
            data_pay: pay_data,
          });
          return 'responsecode=1&desc=confirm-success';
        } else {
          this.main_repository.update(orderId._id, {
            status: 'payfail',
            data_pay: pay_data,
          });
          return 'responsecode=1&desc=confirm-success';
        }
      } else {
        return 'responsecode=0&desc=confirm-fail';
      }
    } else {
      return 'responsecode=0&desc=confirm-fail';
    }
  }
}
