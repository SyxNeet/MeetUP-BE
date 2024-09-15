"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const casl_ability_factory_1 = require("../../casl/casl-ability.factory");
const common_1 = require("@nestjs/common");
const base_abstract_service_1 = require("../shared/services/base.abstract.service");
const curency_service_1 = require("../curency/curency.service");
const tour_price_service_1 = require("../tour-prices/tour-price.service");
const tour_service_service_1 = require("../tour-service/tour-service.service");
const tours_service_1 = require("../tours/tours.service");
const config_1 = require("@nestjs/config");
const nestjs_i18n_1 = require("nestjs-i18n");
const image_dto_1 = require("../shared/dto/image.dto");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const dayjs = require("dayjs");
const order_entity_1 = require("../shared/entities/order.entity");
const nestjs_rabbitmq_1 = require("@golevelup/nestjs-rabbitmq");
const email_service_1 = require("../email/email.service");
const number_1 = require("../../utils/number");
const transaction_entity_1 = require("../shared/entities/transaction.entity");
let OrderService = class OrderService extends base_abstract_service_1.BaseServiceAbstract {
    constructor(orderModel, transactionModel, main_repository, gift_repository, caslAbilityFactory, curency_service, tourPrice_service, tourService_service, tour_service, configService, emailService) {
        super(main_repository);
        this.orderModel = orderModel;
        this.transactionModel = transactionModel;
        this.main_repository = main_repository;
        this.gift_repository = gift_repository;
        this.caslAbilityFactory = caslAbilityFactory;
        this.curency_service = curency_service;
        this.tourPrice_service = tourPrice_service;
        this.tourService_service = tourService_service;
        this.tour_service = tour_service;
        this.configService = configService;
        this.emailService = emailService;
    }
    async findAllOrder(query) {
        const { page, limit, search, startDate, endDate, orderBy, order } = query;
        let to, from;
        if (!endDate && !!startDate) {
            to = dayjs(endDate).add(1, 'day').hour(17).minute(0).second(0).toDate();
            from = dayjs(endDate).startOf('month').subtract(1, 'day').hour(7).minute(0).second(0).toDate();
        }
        if (!!startDate && !endDate) {
            from = dayjs(startDate).subtract(1, 'day').hour(7).minute(0).second(0).toDate();
            to = dayjs(startDate).endOf('month').add(1, 'day').hour(17).minute(0).second(0).toDate();
        }
        if (!!startDate && !!endDate) {
            if (dayjs(startDate).diff(endDate, 'days') > 31) {
                throw new common_1.BadRequestException('The time period you selected exceeds the limit of 1 month', 'limit-day');
            }
            to = dayjs(endDate).add(1, 'day').hour(17).minute(0).second(0).toDate();
            from = dayjs(startDate).subtract(1, 'day').hour(16).minute(0).second(0).toDate();
        }
        const pipeline = [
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
        let pipelineData = [];
        let pipelineCount = [];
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
        pipelineData = [
            ...pipeline
        ];
        if (orderBy && order) {
            pipelineData.push({
                $sort: {
                    [orderBy]: order === "asc" ? 1 : -1
                }
            });
        }
        else {
            pipelineData.push({
                $sort: {
                    updated_at: -1
                }
            });
        }
        pipelineData.push({
            $skip: Number(page > 0 ? (page - 1) * limit : 0),
        }, {
            $limit: Number(limit),
        });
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
    async findOne(id) {
        const data = await this.orderModel.findById(id).populate('customer_id').populate('provider_code').populate('vendorId');
        if (data) {
            const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
            const lang = nestjs_i18n_1.I18nContext.current().lang;
            return this.orderInfo(data.toJSON(), {
                default_lang,
                lang,
                curency: "VND"
            });
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async transactionByCode(code) {
        const data = await this.transactionModel.find({
            vpc_OrderInfo: code
        });
        if (data) {
            return data.map(item => ({
                vpc_OrderInfo: item?.vpc_OrderInfo,
                vpc_Amount: item?.data?.vpc_Amount,
                vpc_Command: item?.data?.vpc_Command,
                vpc_Message: item?.data?.vpc_Message,
                vpc_TxnResponseCode: item?.data?.vpc_TxnResponseCode,
                created_at: item?.created_at,
            }));
        }
        else {
            throw new common_1.NotFoundException();
        }
    }
    async orderInfo(orderContent, other) {
        const { curency, lang, default_lang } = other;
        let orderDetail = {
            ...orderContent
        };
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const tourInfo = await this.tour_service.findOne(orderDetail?.product_id);
        if (tourInfo) {
            orderDetail.info = {
                ...tourInfo,
                images: tourInfo?.images ? tourInfo?.images.map((i) => new image_dto_1.ImageDtoType(i)) : [],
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
                let content_detail_lang = {};
                if (lang == default_lang) {
                    content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                        ? itemInfo?.content[`${lang}`]
                        : {};
                }
                else {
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
                    let content_detail_lang = {};
                    if (lang == default_lang) {
                        content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                            ? itemInfo?.content[`${lang}`]
                            : {};
                    }
                    else {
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
                }
                else if (item?.type == 'service-customize') {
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
                }
                else {
                    const itemInfo = await this.gift_repository.findOneById(item?.id);
                    let content_detail_lang = {};
                    if (lang == default_lang) {
                        content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                            ? itemInfo?.content[`${lang}`]
                            : {};
                    }
                    else {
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
    async createBy(idTour, create_dto, user) {
        const tour = await this.main_repository.create({
            ...create_dto,
            ...{
                author: user._id,
            },
        });
        return tour;
    }
    async update_by(id, update_dto, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            const tour_check = new order_entity_1.Order();
        }
        catch (error) {
            throw error;
        }
    }
    async delete(id, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            const tour_check = new order_entity_1.Order();
            return this.main_repository.softDelete(id);
        }
        catch (error) {
            throw error;
        }
    }
    async permanentlyDelete(id, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id);
            const tour_check = new order_entity_1.Order();
            return this.main_repository.permanentlyDelete(id);
        }
        catch (error) {
            throw error;
        }
    }
    async findByLangAndTourId(idTour) {
        return await this.main_repository.findAllNoCount({
            tourId: idTour,
        });
    }
    async serviceCreate(create_dto) {
        const tour = await this.main_repository.create(create_dto);
        return tour;
    }
    async serviceGetOne(id, user) {
        return this.main_repository.findOneById(id);
    }
    async serviceGetOneByCode(code) {
        return this.main_repository.findOneByCondition({
            code: code.toLowerCase()
        });
    }
    async serviceGetAll(user) {
        return this.main_repository.findAllNoCount({
            customer_id: user?._id,
        });
    }
    async serviceGetInfo(orderContent, other) {
        const { curency, lang, default_lang } = other;
        let orderDetail = {
            ...orderContent
        };
        const curency_setting = await this.curency_service.serviceGetOne(curency);
        const tourInfo = await this.tour_service.findOne(orderDetail?.product_id);
        if (tourInfo) {
            orderDetail.info = {
                ...tourInfo,
                images: tourInfo?.images ? tourInfo?.images.map((i) => new image_dto_1.ImageDtoType(i)) : [],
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
                discount_convert: orderDetail?.price?.discount * curency_setting?.transfer,
            };
        }
        orderDetail.symbol = curency_setting.symbol;
        let line_item = [];
        if (orderDetail?.line_item && orderDetail?.line_item.length > 0) {
            for await (const item of orderDetail?.line_item) {
                const itemInfo = await this.tourPrice_service.findOneById(item?.id);
                let content_detail_lang = {};
                if (lang == default_lang) {
                    content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                        ? itemInfo?.content[`${lang}`]
                        : {};
                }
                else {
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
                    total_cost_convert: (item?.total_cost ? item?.total_cost : 0) *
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
                    let content_detail_lang = {};
                    if (lang == default_lang) {
                        content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                            ? itemInfo?.content[`${lang}`]
                            : {};
                    }
                    else {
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
                }
                else {
                    const itemInfo = await this.gift_repository.findOneById(item?.id);
                    let content_detail_lang = {};
                    if (lang == default_lang) {
                        content_detail_lang = itemInfo?.content.hasOwnProperty(`${lang}`)
                            ? itemInfo?.content[`${lang}`]
                            : {};
                    }
                    else {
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
    async handleEmailNewOrder(msg) {
        try {
            const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
            const orderInfo = await this.orderModel.findById(msg)
                .populate([
                "product_id",
                "provider_code",
                "vendorId"
            ]);
            let contentTable = `<table style="border-collapse: collapse; border-width: 1px;" border="1">
      <colgroup> <col style="width:25%"> <col style="width:75%"> </colgroup>
      <thead><tr><th scope="col" colspan='2'
      style="background-color:rgb(15,81,93);text-align: left;"
      ><span style="color:rgb(255,255,255);font-family: Poppins,sans-serif;">`;
            contentTable += orderInfo?.product_id?.content[default_lang]?.name + `</span></th></tr></thead><tbody>`;
            contentTable += `<tr>
<td >Tour name</td>
<td><strong>${orderInfo?.product_id?.content[default_lang]?.name || ""}</strong></td>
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
  <td>${orderInfo?.date} from ${orderInfo?.pick_up} to ${typeof orderInfo?.product_id?.destination == 'string' ? orderInfo?.product_id?.destination : (orderInfo?.product_id?.destination?.formattedAddress ? orderInfo?.product_id?.destination?.formattedAddress : "")}</td>
</tr>`;
            contentTable += `<tr>
<td >Tour duration</td>
<td><strong>${orderInfo?.product_id?.numberOfDays > 1 ? `${orderInfo?.product_id?.numberOfDays} days` : `${orderInfo?.product_id?.numberOfDays} day`} ${orderInfo?.product_id?.numberOfNights > 0 ? (orderInfo?.product_id?.numberOfNights > 1 ? ` - ${orderInfo?.product_id?.numberOfNights} nights` : ` - ${orderInfo?.product_id?.numberOfNights} night`) : ""}</strong></td>
</tr>`;
            for await (const item of orderInfo?.line_item) {
                const priceInfo = await this.tourPrice_service.findOneById(item.id);
                contentTable += `<tr>
        <td>${priceInfo?.content[default_lang]?.name ? priceInfo?.content[default_lang]?.name : ""}</td>
          <td>${(0, number_1.utilsFormatNumber)(item?.quality)} x ${(0, number_1.utilsFormatNumber)(item?.price ? item?.price : 0, "USD", "USD")}</td>
        </tr>`;
            }
            contentTable += `<tr>
      <td >Message</td>
      <td><strong>${orderInfo?.messager ? orderInfo?.messager : ""}</strong></td>
      </tr>`;
            let contentService = ``;
            let contentGift = "";
            for await (const item of orderInfo?.extension) {
                if (item?.type == "service") {
                    const serviceInfo = await this.tourService_service.findOneById(item.id);
                    contentService += `<tr>
          <td >${serviceInfo?.content[default_lang]?.name || ""}</td>
          <td>${(0, number_1.utilsFormatNumber)(item?.quality)} x ${(0, number_1.utilsFormatNumber)(item?.price ? item?.price : 0, "USD", "USD")}</td>
          </tr>`;
                }
                else if (item?.type == "gift") {
                    const giftInfo = await this.gift_repository.findOneById(item.id);
                    contentGift += `<tr>
          <td >${giftInfo?.content[default_lang]?.name || ""}</td>
          <td>${(0, number_1.utilsFormatNumber)(item?.quality)} x ${(0, number_1.utilsFormatNumber)(item?.total ? item?.total : 0, "USD", "USD")}(${(0, number_1.utilsFormatNumber)(item?.price ? item?.price : 0, "USD", "USD")})</td>
          </tr>`;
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
      <td>${(0, number_1.utilsFormatNumber)(orderInfo?.total ? orderInfo?.total : 0, "USD", "USD")} (${orderInfo?.price?.total_convert_vn ? (0, number_1.utilsFormatNumber)(orderInfo?.price?.total_convert_vn, "VND", "VND") : 0})</td>
      </tr>`;
            contentTable += `<tr>
      <td >Service charge</td>
      <td>0</td>
      </tr>`;
            contentTable += `<tr>
      <td >Total Amount</td>
      <td><strong>${(0, number_1.utilsFormatNumber)(orderInfo?.total ? orderInfo?.total : 0, "USD", "USD")} (${orderInfo?.price?.total_convert_vn ? (0, number_1.utilsFormatNumber)(orderInfo?.price?.total_convert_vn, "VND", "VND") : 0})</strong></td>
      </tr>`;
            contentTable += '</tbody></table>';
            let actioSendMail = [];
            let dataActionMail = {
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
                actioSendMail.push(this.emailService.sendMailOrder({
                    to: orderInfo?.email,
                    data: dataActionMail,
                    code: "Email_New_Order_User"
                }));
            }
            if (orderInfo?.vendorId?.email) {
                actioSendMail.push(this.emailService.sendMailOrder({
                    to: orderInfo?.vendorId?.email,
                    data: dataActionMail,
                    code: "Email_New_Order_Vendor"
                }));
            }
            if (orderInfo?.provider_code?.email) {
                actioSendMail.push(this.emailService.sendMailOrder({
                    to: orderInfo?.provider_code?.email,
                    data: dataActionMail,
                    code: "Email_New_Order_Aff"
                }));
            }
            actioSendMail.push(this.emailService.sendMailOrder({
                to: "meetupltdmarketing@gmail.com",
                data: dataActionMail,
                code: "Email_New_Order_Admin"
            }));
            Promise.all(actioSendMail);
            return true;
        }
        catch (error) {
            console.log('error', error);
            return false;
        }
    }
};
exports.OrderService = OrderService;
__decorate([
    (0, nestjs_rabbitmq_1.RabbitSubscribe)({
        exchange: 'order',
        routingKey: 'order-email',
        queue: 'order-email',
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], OrderService.prototype, "handleEmailNewOrder", null);
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(order_entity_1.Order.name)),
    __param(1, (0, mongoose_1.InjectModel)(transaction_entity_1.Transaction.name)),
    __param(2, (0, common_1.Inject)('OrderRepositoryInterface')),
    __param(3, (0, common_1.Inject)('GiftRepositoryInterface')),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model, Object, Object, casl_ability_factory_1.CaslAbilityFactory,
        curency_service_1.CurencyService,
        tour_price_service_1.TourPriceService,
        tour_service_service_1.TourServiceService,
        tours_service_1.ToursService,
        config_1.ConfigService,
        email_service_1.EmailService])
], OrderService);
//# sourceMappingURL=order.service.js.map