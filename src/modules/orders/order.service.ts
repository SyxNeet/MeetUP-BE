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
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { EmailService } from '@modules/email/email.service';
import { utilsFormatNumber } from 'src/utils/number';
import { Transaction } from '@modules/shared/entities/transaction.entity';

@Injectable()
export class OrderService extends BaseServiceAbstract<Order> {
  constructor(
    @InjectModel(Order.name)
    protected orderModel: Model<Order>,
    @InjectModel(Transaction.name)
    protected transactionModel: Model<Transaction>,
    @Inject('OrderRepositoryInterface')
    private readonly main_repository: OrderRepositoryInterface,
    @Inject('GiftRepositoryInterface')
    private readonly gift_repository: GiftRepositoryInterface,
    private caslAbilityFactory: CaslAbilityFactory,
    private curency_service: CurencyService,
    private tourPrice_service: TourPriceService,
    private tourService_service: TourServiceService,
    private tour_service: ToursService,
    private configService: ConfigService,
    private readonly emailService: EmailService,
  ) {
    super(main_repository);
  }

  async findAllOrder(query: ListOrderDto) {
    const { page, limit, search, startDate, endDate, orderBy, order } = query;
    let to, from;

    if (!endDate && !!startDate) {
      to = dayjs(endDate).add(1, 'day').hour(17).minute(0).second(0).toDate();
      from = dayjs(endDate)
        .startOf('month')
        .subtract(1, 'day')
        .hour(7)
        .minute(0)
        .second(0)
        .toDate();
    }
    if (!!startDate && !endDate) {
      from = dayjs(startDate)
        .subtract(1, 'day')
        .hour(7)
        .minute(0)
        .second(0)
        .toDate();
      to = dayjs(startDate)
        .endOf('month')
        .add(1, 'day')
        .hour(17)
        .minute(0)
        .second(0)
        .toDate();
    }
    if (!!startDate && !!endDate) {
      if (dayjs(startDate).diff(endDate, 'days') > 31) {
        throw new BadRequestException(
          'The time period you selected exceeds the limit of 1 month',
          'limit-day',
        );
      }
      to = dayjs(endDate).add(1, 'day').hour(17).minute(0).second(0).toDate();
      from = dayjs(startDate)
        .subtract(1, 'day')
        .hour(16)
        .minute(0)
        .second(0)
        .toDate();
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
          'customer.name': '$customer.name',
          'customer.phone': '$customer.phone',
          pax: { $sum: '$line_item.quality' },
          price: 1,
          date: 1,
          status: true,
          created_at: 1,
          updated_at: 1,
          vendors: 1,
          tours: 1,
          commission: 1,
          name: 1,
          email: 1,
          whatsapp: 1,
          total: 1,
        },
      },
    ];
    let pipelineData: any = [];
    let pipelineCount: any = [];
    if (search) {
      pipeline.push({
        $match: {
          $or: [
            { 'customer.name': { $regex: new RegExp(search, 'i') } },
            { 'customer.email': { $regex: new RegExp(search, 'i') } },
            { 'customer.phone': { $regex: new RegExp(search, 'i') } },
          ],
        },
      });
    }
    // if (from && to) {
    //   pipeline.push({
    //     $match: {
    //       date: {
    //         $gte: from,
    //         $lte: to,
    //       },
    //     },
    //   });
    // }

    if (from && to) {
      pipeline.push({
        $match: {
          updated_at: {
            $gte: from,
            $lte: to,
          },
        },
      });
    }

    pipelineData = [...pipeline];
    if (orderBy && order) {
      pipelineData.push({
        $sort: {
          [orderBy]: order === 'asc' ? 1 : -1,
        },
      });
    } else {
      pipelineData.push({
        $sort: {
          updated_at: -1,
        },
      });
    }
    pipelineData.push(
      {
        $skip: Number(page > 0 ? (page - 1) * limit : 0),
      },
      {
        $limit: Number(limit),
      },
    );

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

  async findOne(id: IdMongodb) {
    const data: any = await this.orderModel
      .findById(id)
      .populate('customer_id')
      .populate('provider_code')
      .populate('vendorId');
    if (data) {
      const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
      const lang = I18nContext.current().lang;
      return this.orderInfo(data.toJSON(), {
        default_lang,
        lang,
        curency: 'VND',
      });
    } else {
      throw new NotFoundException();
    }
  }

  async transactionByCode(code: string) {
    const data: any = await this.transactionModel.find({
      vpc_OrderInfo: code,
    });
    if (data) {
      return data.map((item) => ({
        vpc_OrderInfo: item?.vpc_OrderInfo,
        vpc_Amount: item?.data?.vpc_Amount,
        vpc_Command: item?.data?.vpc_Command,
        vpc_Message: item?.data?.vpc_Message,
        vpc_TxnResponseCode: item?.data?.vpc_TxnResponseCode,
        created_at: item?.created_at,
      }));
    } else {
      throw new NotFoundException();
    }
  }

  async orderInfo(orderContent, other): Promise<Order> {
    const { curency, lang, default_lang } = other;
    let orderDetail: any = {
      ...orderContent,
    };
    const curency_setting = await this.curency_service.serviceGetOne(curency);
    const tourInfo = await this.tour_service.findOne(orderDetail?.product_id);
    if (tourInfo) {
      orderDetail.info = {
        ...tourInfo,
        images: tourInfo?.images
          ? tourInfo?.images.map((i: any) => new ImageDtoType(i))
          : [],
        provider: {
          ...tourInfo?.vendorId,
          website: tourInfo?.vendorId?.website
            ? tourInfo?.vendorId?.website
            : '',
        },
        vendorId: null,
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
          quality: item?.quality,
          total: item?.total,
          total_cost: item?.total_cost ? item?.total_cost : 0,
          discount: item?.discount ? item?.discount : 0,
          name: content_detail_lang?.name,
        });
      }
    }
    orderDetail.line_item = line_item;
    let extension = [];
    if (orderDetail?.extension && orderDetail?.extension.length > 0) {
      for await (const item of orderDetail?.extension) {
        if (item?.type == 'service') {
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
            discount: item?.discount ? item?.discount : 0,
            name: content_detail_lang?.name,
            unit: content_detail_lang?.unit,
          });
        } else if (item?.type == 'service-customize') {
          extension.push({
            id: item?.id,
            style: item?.type,
            price: item?.price,
            quality: item?.quality,
            total: item?.total,
            discount: item?.discount ? item?.discount : 0,
            name: item?.name,
            unit: item?.unit,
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
            discount: item?.discount ? item?.discount : 0,
            name: content_detail_lang?.name,
            unit: content_detail_lang?.unit,
          });
        }
      }
    }
    orderDetail.extension = extension;

    return orderDetail;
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

  async serviceCreate(create_dto: any): Promise<Order> {
    const tour = await this.main_repository.create(create_dto);
    return tour;
  }

  async serviceGetOne(id: IdMongodb, user): Promise<Order> {
    return this.main_repository.findOneById(id);
  }

  async serviceGetOneByCode(code: string): Promise<Order> {
    return this.main_repository.findOneByCondition({
      code: code.toLowerCase(),
    });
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
        images: tourInfo?.images
          ? tourInfo?.images.map((i: any) => new ImageDtoType(i))
          : [],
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

  // async updateIPNOrder(pay_data) {
  //   const code = pay_data.vpc_OrderInfo;
  //   const orderId = await this.main_repository.findOneByCondition({
  //     code,
  //   });
  //   if (orderId && orderId?.status != 'success') {
  //     const default_lang = this.config_service.getOrThrow('FALLBACK_LANGUAGE');
  //     const lang = I18nContext.current().lang;
  //     const Kiss = Object.keys(pay_data).sort();

  //     let stringHashData: any = '';
  //     let urlRedirect = 'https://mtf.onepay.vn/paygate/vpcpay.op?';
  //     let pay_dataAZ: any = {};
  //     for await (const item of Kiss) {
  //       pay_dataAZ[item] = pay_data[item];
  //       if (
  //         pay_data[item] != null &&
  //         item != 'vpc_SecureHash' &&
  //         (item.substring(0, 4) == 'vpc_' || item.substring(0, 5) == 'user_')
  //       ) {
  //         stringHashData += item + '=' + pay_data[item] + '&';
  //       }
  //     }
  //     stringHashData = stringHashData.slice(0, -1);
  //     const secureSecret = this.config_service.get('PAY_SECURE_SECRET');
  //     const secretBinary = Buffer.from(secureSecret, 'hex');
  //     const vpc_SecureHash = createHmac('sha256', secretBinary)
  //       .update(stringHashData)
  //       .digest('hex');
  //     if (vpc_SecureHash.toUpperCase() == pay_data?.vpc_SecureHash) {
  //       if (pay_data?.vpc_TxnResponseCode == 0) {
  //         this.main_repository.update(orderId._id, {
  //           status: 'success',
  //           data_pay: pay_data,
  //         });
  //         return 'responsecode=1&desc=confirm-success';
  //       } else {
  //         this.main_repository.update(orderId._id, {
  //           status: 'payfail',
  //           data_pay: pay_data,
  //         });
  //         return 'responsecode=1&desc=confirm-success';
  //       }
  //     } else {
  //       return 'responsecode=0&desc=confirm-fail';
  //     }
  //   } else {
  //     return 'responsecode=0&desc=confirm-fail';
  //   }
  // }

  @RabbitSubscribe({
    exchange: 'order',
    routingKey: 'order-email',
    queue: 'order-email',
  })
  async handleEmailNewOrder(msg) {
    try {
      const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
      const orderInfo = await this.orderModel
        .findById(msg)
        .populate(['product_id', 'provider_code', 'vendorId']);

      let contentTable = `<table style="border-collapse: collapse; border-width: 1px;" border="1">
      <colgroup> <col style="width:25%"> <col style="width:75%"> </colgroup>
      <thead><tr><th scope="col" colspan='2'
      style="background-color:rgb(15,81,93);text-align: left;"
      ><span style="color:rgb(255,255,255);font-family: Poppins,sans-serif;">`;
      contentTable +=
        orderInfo?.product_id?.content[default_lang]?.name +
        `</span></th></tr></thead><tbody>`;

      contentTable += `<tr>
<td >Tour name</td>
<td><strong>${orderInfo?.product_id?.content[default_lang]?.name || ''}</strong></td>
</tr>`;
      contentTable += `<tr>
  <td >Name</td>
  <td><strong>${orderInfo?.name}</strong></td>
</tr>`;
      contentTable += `<tr>
  <td >Contact info</td>
  <td>${orderInfo?.email} - ${orderInfo?.whatsapp}</td>
</tr>`;
      contentTable += `<tr>
  <td >Pickup</td>
  <td>${orderInfo?.date} from ${orderInfo?.pick_up} to ${typeof orderInfo?.product_id?.destination == 'string' ? orderInfo?.product_id?.destination : orderInfo?.product_id?.destination?.formattedAddress ? orderInfo?.product_id?.destination?.formattedAddress : ''}</td>
</tr>`;
      contentTable += `<tr>
<td >Tour duration</td>
<td><strong>${orderInfo?.product_id?.numberOfDays > 1 ? `${orderInfo?.product_id?.numberOfDays} days` : `${orderInfo?.product_id?.numberOfDays} day`} ${orderInfo?.product_id?.numberOfNights > 0 ? (orderInfo?.product_id?.numberOfNights > 1 ? ` - ${orderInfo?.product_id?.numberOfNights} nights` : ` - ${orderInfo?.product_id?.numberOfNights} night`) : ''}</strong></td>
</tr>`;

      if (orderInfo?.line_item) {
        for await (const item of orderInfo?.line_item) {
          const priceInfo = await this.tourPrice_service.findOneById(item.id);
          contentTable += `<tr>
    <td>${priceInfo?.content[default_lang]?.name ? priceInfo?.content[default_lang]?.name : ''}</td>
      <td>${utilsFormatNumber(item?.quality)} x ${utilsFormatNumber(item?.price ? item?.price : 0, 'USD', 'USD')}</td>
    </tr>`;
        }
      }

      contentTable += `<tr>
      <td >Message</td>
      <td><strong>${orderInfo?.messager ? orderInfo?.messager : ''}</strong></td>
      </tr>`;

      let contentService = ``;
      let contentGift = '';

      if (orderInfo?.extension) {
        for await (const item of orderInfo?.extension) {
          if (item?.type == 'service') {
            const serviceInfo = await this.tourService_service.findOneById(
              item.id,
            );
            contentService += `<tr>
            <td >${serviceInfo?.content[default_lang]?.name || ''}</td>
            <td>${utilsFormatNumber(item?.quality)} x ${utilsFormatNumber(item?.price ? item?.price : 0, 'USD', 'USD')}</td>
            </tr>`;
          } else if (item?.type == 'gift') {
            const giftInfo = await this.gift_repository.findOneById(item.id);
            contentGift += `<tr>
            <td >${giftInfo?.content[default_lang]?.name || ''}</td>
            <td>${utilsFormatNumber(item?.quality)} x ${utilsFormatNumber(item?.total ? item?.total : 0, 'USD', 'USD')}(${utilsFormatNumber(item?.price ? item?.price : 0, 'USD', 'USD')})</td>
            </tr>`;
          }
        }
      }

      contentTable += `<tr>
      <td colspan='2' 
      style="background-color:rgb(15,81,93);text-align: left;"
      ><span style="color:rgb(255,255,255);font-family: Poppins,sans-serif;">Service</span></td>
      </tr>`;
      contentTable += contentService;
      contentTable += `<tr>
      <td colspan='2'
      style="background-color:rgb(15,81,93);text-align: left;"
      ><span style="color:rgb(255,255,255);font-family: Poppins,sans-serif;">Gift</span></td>
      </tr>`;
      contentTable += contentGift;

      contentTable += `<tr>
      <td >Provisional</td>
      <td>${utilsFormatNumber(orderInfo?.total ? orderInfo?.total : 0, 'USD', 'USD')} (${orderInfo?.price?.total_convert_vn ? utilsFormatNumber(orderInfo?.price?.total_convert_vn, 'VND', 'VND') : 0})</td>
      </tr>`;
      contentTable += `<tr>
      <td >Service charge</td>
      <td>0</td>
      </tr>`;
      contentTable += `<tr>
      <td >Total Amount</td>
      <td><strong>${utilsFormatNumber(orderInfo?.total ? orderInfo?.total : 0, 'USD', 'USD')} (${orderInfo?.price?.total_convert_vn ? utilsFormatNumber(orderInfo?.price?.total_convert_vn, 'VND', 'VND') : 0})</strong></td>
      </tr>`;
      contentTable += '</tbody></table>';

      let actioSendMail: any = [];
      // Send User
      let dataActionMail: any = {
        tour_name: orderInfo?.product_id?.content[default_lang]?.name,
        user_name: orderInfo?.name,
        user_address: orderInfo?.address,
        user_email: orderInfo?.email,
        user_whatsapp: orderInfo?.whatsapp,
        order_detail: contentTable,
        order_code: orderInfo?.code,
        order_pick_up: orderInfo?.pick_up,
        order_date: orderInfo?.date,
        order_created_at: orderInfo?.created_at,
        order_total: orderInfo?.total,
        order_pax: orderInfo?.pax,
        order_discount: orderInfo?.price.discount,
        order_total_convert_vn: orderInfo?.price.total_convert_vn,
        order_status: orderInfo?.status,
      };

      if (orderInfo?.provider_code) {
        dataActionMail = {
          ...dataActionMail,
          aff_name: orderInfo?.provider_code?.name,
          aff_company: orderInfo?.provider_code?.companyName,
          aff_email: orderInfo?.provider_code?.email,
          aff_hotline1: orderInfo?.provider_code?.hotline?.hotline1,
          aff_hotline2: orderInfo?.provider_code?.hotline?.hotline2,
          aff_hotline3: orderInfo?.provider_code?.hotline?.hotline3,
        };
      }
      if (orderInfo?.vendorId) {
        dataActionMail = {
          ...dataActionMail,
          vendor_name: orderInfo?.vendorId?.name,
          vendor_company: orderInfo?.vendorId?.companyName,
          vendor_email: orderInfo?.vendorId?.email,
          vendor_hotline1: orderInfo?.vendorId?.hotline?.hotline1,
          vendor_hotline2: orderInfo?.vendorId?.hotline?.hotline2,
          vendor_hotline3: orderInfo?.vendorId?.hotline?.hotline3,
        };
      }

      if (orderInfo?.email) {
        actioSendMail.push(
          this.emailService.sendMailOrder({
            to: orderInfo?.email,
            data: dataActionMail,
            code: 'Email_New_Order_User',
          }),
        );
      }

      // Send Vendor
      if (orderInfo?.vendorId?.email) {
        actioSendMail.push(
          this.emailService.sendMailOrder({
            to: orderInfo?.vendorId?.email,
            data: dataActionMail,
            code: 'Email_New_Order_Vendor',
          }),
        );
      }

      // Send Aff
      if (orderInfo?.provider_code?.email) {
        actioSendMail.push(
          this.emailService.sendMailOrder({
            to: orderInfo?.provider_code?.email,
            data: dataActionMail,
            code: 'Email_New_Order_Aff',
          }),
        );
      }

      // Send Admin
      actioSendMail.push(
        this.emailService.sendMailOrder({
          to: 'vn.meetup.travel@gmail.com',
          cc: 'booking@meetup.travel',
          data: dataActionMail,
          code: 'Email_New_Order_Admin',
        }),
      );

      Promise.all(actioSendMail);
      // return new Nack(true);
      return true;
    } catch (error) {
      console.log('error', error);
      return false;
    }
  }
}

// tour_name
// user_name
// user_address
// user_email
// user_whatsapp
// order_detail
// order_code
// order_pick_up
// order_date
// order_created_at
// order_total
// order_pax
// order_discount
// order_total_convert_vn
// order_status
//   aff_name
//   aff_company
//   aff_email
//   aff_hotline1
//   aff_hotline2
//   aff_hotline3
//   vendor_name
//   vendor_company
//   vendor_email
//   vendor_hotline1
//   vendor_hotline2
//   vendor_hotline3
