import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Tour } from '../shared/entities/tour.entity';
import { ToursRepositoryInterface } from './interfaces/tours.interface';
import { CreateTourDto } from './dto/create-tour.dto';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { UpdateTourDto } from './dto/update-tour.dto';
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { TourContentRepositoryInterface } from '../tour-content/interfaces/tour.content.interface';
import { I18nContext } from 'nestjs-i18n';
import { TourContentService } from '@modules/tour-content/tour.content.service';
import { TourScheduleService } from '@modules/tour-schedule/tour-schedule.service';
import { TourPriceService } from '@modules/tour-prices/tour-price.service';
import { TourServiceService } from '@modules/tour-service/tour-service.service';
import { RabbitMqService } from '@modules/rabbitmq/rabbitmq.service';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { EmailService } from '@modules/email/email.service';
import { ReqTourFilterDto } from './dto/req.tour-filter.dto';
import * as dayjs from 'dayjs';
import { InjectModel } from '@nestjs/mongoose';
import mongoose, { Model, ObjectId } from 'mongoose';
import slugify from 'slugify';
import { v2 } from '@google-cloud/translate';
import { Translate } from '@google-cloud/translate/build/src/v2';
import { Lang } from '@modules/langs/entities/lang.entity';
import { TourContent } from '@modules/shared/entities/tour-content.entity';
const { htmlToText } = require('html-to-text');

@Injectable()
export class ToursService extends BaseServiceAbstract<Tour> {
    private translateClient: Translate;
    constructor(
        @InjectModel(Tour.name)
        protected tourModel: Model<Tour>,
        @InjectModel(Lang.name)
        protected langModel: Model<Lang>,
        @InjectModel(TourContent.name)
        protected tourContentModel: Model<TourContent>,

        private readonly configService: ConfigService,
        @Inject('ToursRepositoryInterface')
        private readonly main_repository: ToursRepositoryInterface,
        // @Inject('TourContentRepositoryInterface')
        // private readonly content_repository: TourContentRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory,
        private readonly content_service: TourContentService,
        private readonly schedule_service: TourScheduleService,
        private readonly price_service: TourPriceService,
        private readonly service_service: TourServiceService,
        private readonly rabbitMqService: RabbitMqService
    ) {
        super(main_repository);
        this.translateClient = new v2.Translate({
            projectId: this.configService.get("GOOGLE_CLOUD_PROJECT_ID"),
            key: "AIzaSyDrpOLDZja_338j2hH3TUWxNjUNXsgd3z0"
        });
    }

    // async onModuleInit() {
    //     // console.log(`The module has been initialized.`);
    //     // // const translation = await translate.translate("LINH UNG PAGODA- MARBLE MOUTAIN- HOI AN ", "vn");
    //     // const text = 'LINH UNG PAGODA- MARBLE MOUTAIN- HOI AN';

    //     // // The target language
    //     // const target = 'vi';

    //     // this.langModel.find({

    //     // })
    //     // const [translation] = await this.translateClient.translate(text, target);
    //     // console.log(`Text: ${text}`);
    //     // console.log(`Translation: ${translation}`);
    //     // console.log(`The module has been initialized.`, translation);
    //     const tour: any = await this.main_repository.findAllNoCount({});
    //     for await (const item of tour) {
    //         const name = slugify(item?.content['en']?.name.toLowerCase() || "", {
    //             remove: /[*+~.()'"!:@,]/g
    //         })
    //         const infoOther = item?.content['en']?.infoOther
    //         console.log(`-`, name);

    //         const content = htmlToText(item?.content['en']?.description, {
    //             wordwrap: 220
    //         });
    //         const checkEN = await this.tourContentModel.findOne({
    //             tourId: item._id,
    //             lang: "en",
    //         })

    //         if (!checkEN) {
    //             const nameT = item?.content['en']?.name;
    //             const descriptionT = item?.content['en']?.description;
    //             const contentT = content;
    //             const keywordSearch = slugify(nameT.toLowerCase() || "", "")

    //             const highlight = item?.content['en']?.highlight
    //             const QandA = item?.content['en']?.QandA
    //             const utilitiesIncluded_input = item?.content['en']?.utilitiesIncluded_input
    //             const exclusionUtility_input = item?.content['en']?.exclusionUtility_input

    //             const dataEN = {
    //                 tourId: item._id,
    //                 lang: "en",
    //                 name: nameT,
    //                 description: descriptionT,
    //                 content: contentT,
    //                 keysearch: keywordSearch,
    //                 highlight: highlight,
    //                 exclusionUtility_input: exclusionUtility_input,
    //                 utilitiesIncluded_input: utilitiesIncluded_input,
    //                 QandA: QandA
    //             }
    //             await this.tourContentModel.create(dataEN)
    //         }

    //         const checkEx = await this.tourContentModel.findOne({
    //             tourId: item._id,
    //             lang: "vn",
    //         })

    //         if (!checkEx) {
    //             const nameT = await this.translateClient.translate(item?.content['en']?.name, 'vi');
    //             const descriptionT = await this.translateClient.translate(item?.content['en']?.description, 'vi');
    //             const contentT = await this.translateClient.translate(content, 'vi');
    //             const keywordSearch = slugify(nameT[0].toLowerCase() || "", "")
    //             const highlight = await Promise.all(item?.content['en']?.highlight.map(i => this.translateClient.translate(i, 'vi')))
    //             const utilitiesIncluded_input = await Promise.all(item?.content['en']?.utilitiesIncluded_input.map(i => this.translateClient.translate(i, 'vi')))
    //             const exclusionUtility_input = await Promise.all(item?.content['en']?.exclusionUtility_input.map(i => this.translateClient.translate(i, 'vi')))
    //             let QandA = [];
    //             for await (const index of item?.content['en']?.QandA) {
    //                 const [translation] = await this.translateClient.translate([
    //                     index.question,
    //                     index.answer
    //                 ], 'vi')
    //                 QandA.push({
    //                     question: translation[0],
    //                     answer: translation[1]
    //                 })
    //             }

    //             const dataVN = {
    //                 tourId: item._id,
    //                 lang: "vn",
    //                 name: nameT[0],
    //                 description: descriptionT[0],
    //                 content: contentT[0],
    //                 keysearch: keywordSearch,
    //                 highlight: highlight.map(item => item[0]),
    //                 exclusionUtility_input: exclusionUtility_input.map(item => item[0]),
    //                 utilitiesIncluded_input: utilitiesIncluded_input.map(item => item[0]),
    //                 QandA: QandA
    //             }
    //             await this.tourContentModel.create(dataVN)
    //         }

    //         const checkCN = await this.tourContentModel.findOne({
    //             tourId: item._id,
    //             lang: "cn",
    //         })

    //         if (!checkCN) {
    //             const nameT = await this.translateClient.translate(item?.content['en']?.name, 'zh');
    //             const descriptionT = await this.translateClient.translate(item?.content['en']?.description, 'zh');
    //             const contentT = await this.translateClient.translate(content, 'zh');
    //             const keywordSearch = slugify(item?.content['en']?.name.toLowerCase() || "", "")

    //             const highlight = await Promise.all(item?.content['en']?.highlight.map(i => this.translateClient.translate(i, 'zh')))
    //             const utilitiesIncluded_input = await Promise.all(item?.content['en']?.utilitiesIncluded_input.map(i => this.translateClient.translate(i, 'zh')))
    //             const exclusionUtility_input = await Promise.all(item?.content['en']?.exclusionUtility_input.map(i => this.translateClient.translate(i, 'zh')))
    //             let QandA = [];
    //             for await (const index of item?.content['en']?.QandA) {
    //                 const [translation] = await this.translateClient.translate([
    //                     index.question,
    //                     index.answer
    //                 ], 'zh')
    //                 QandA.push({
    //                     question: translation[0],
    //                     answer: translation[1]
    //                 })
    //             }

    //             const dataCN = {
    //                 tourId: item._id,
    //                 lang: "cn",
    //                 name: nameT[0],
    //                 description: descriptionT[0],
    //                 content: contentT[0],
    //                 keysearch: keywordSearch,
    //                 highlight: highlight.map(item => item[0]),
    //                 exclusionUtility_input: exclusionUtility_input.map(item => item[0]),
    //                 utilitiesIncluded_input: utilitiesIncluded_input.map(item => item[0]),
    //                 QandA: QandA
    //             }
    //             await this.tourContentModel.create(dataCN)
    //         }

    //         const checkKR = await this.tourContentModel.findOne({
    //             tourId: item._id,
    //             lang: "kr",
    //         })
    //         if (!checkKR) {
    //             const nameT = await this.translateClient.translate(item?.content['en']?.name, 'ko');
    //             const descriptionT = await this.translateClient.translate(item?.content['en']?.description, 'ko');
    //             const contentT = await this.translateClient.translate(content, 'ko');
    //             const keywordSearch = slugify(item?.content['en']?.name.toLowerCase() || "", "")

    //             const highlight = await Promise.all(item?.content['en']?.highlight.map(i => this.translateClient.translate(i, 'ko')))
    //             const utilitiesIncluded_input = await Promise.all(item?.content['en']?.utilitiesIncluded_input.map(i => this.translateClient.translate(i, 'ko')))
    //             const exclusionUtility_input = await Promise.all(item?.content['en']?.exclusionUtility_input.map(i => this.translateClient.translate(i, 'ko')))
    //             let QandA = [];
    //             for await (const index of item?.content['en']?.QandA) {
    //                 const [translation] = await this.translateClient.translate([
    //                     index.question,
    //                     index.answer
    //                 ], 'ko')
    //                 QandA.push({
    //                     question: translation[0],
    //                     answer: translation[1]
    //                 })
    //             }
    //             const dataKR = {
    //                 tourId: item._id,
    //                 lang: "kr",
    //                 name: nameT[0],
    //                 description: descriptionT[0],
    //                 content: contentT[0],
    //                 keysearch: keywordSearch,
    //                 highlight: highlight.map(item => item[0]),
    //                 exclusionUtility_input: exclusionUtility_input.map(item => item[0]),
    //                 utilitiesIncluded_input: utilitiesIncluded_input.map(item => item[0]),
    //                 QandA: QandA
    //             }
    //             await this.tourContentModel.create(dataKR)
    //         }
    //         await this.main_repository.update(item._id, {
    //             slug: name,
    //             infoOther
    //         });

    //     }
    //     console.log(`End`);
    // }

    async findAll(
        filter: ReqTourFilterDto,
        projection?: string,
        options?: object
    ) {
        try {
            const { page, limit, startDate, endDate, status } = filter;
            let to, from;
            const lang = I18nContext.current().lang;

            if (!endDate && !!startDate) {
                to = dayjs(endDate).add(1, 'day').hour(17).minute(0).second(0).toDate();
                from = dayjs(endDate).startOf('month').subtract(1, 'day').hour(7).minute(0).second(0).toDate();
            } if (!!startDate && !endDate) {
                from = dayjs(startDate).subtract(1, 'day').hour(7).minute(0).second(0).toDate();
                to = dayjs(startDate).endOf('month').add(1, 'day').hour(17).minute(0).second(0).toDate();
            } if (!!startDate && !!endDate) {
                if (dayjs(startDate).diff(endDate, 'days') > 31) {
                    throw new BadRequestException('The time period you selected exceeds the limit of 1 month', 'limit-day');
                }
                to = dayjs(endDate).add(1, 'day').hour(17).minute(0).second(0).toDate();
                from = dayjs(startDate).subtract(1, 'day').hour(16).minute(0).second(0).toDate();
            }
            let pipeline = [];
            if (status === "all") {
                pipeline.push({
                    $match: {
                        'deleted_at': null
                    },
                })
            } else if (status === "delete") {
                pipeline.push({
                    $match: {
                        'deleted_at': { $ne: null }
                    },
                })
            }
            pipeline.push(
                {
                    $lookup: {
                        from: 'tourcontents',
                        let: { tourId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    lang,
                                    $expr: {
                                        $eq: ["$tourId", "$$tourId"]
                                    }
                                },
                            },
                            { $project: { _id: 0, name: 1 } }
                        ],
                        as: 'contents',
                    },
                },
                {
                    $unwind: {
                        path: '$contents',
                        preserveNullAndEmptyArrays: true,
                    },
                },
                {
                    $lookup: {
                        from: 'vendors',
                        localField: 'vendorId',
                        foreignField: '_id',
                        as: 'vendorId',
                    },
                },
                {
                    $unwind: {
                        path: '$vendorId',
                        preserveNullAndEmptyArrays: true,
                    },
                },
                {
                    $lookup: {
                        from: 'files',
                        localField: 'images',
                        foreignField: '_id',
                        pipeline: [
                            {
                                $lookup: {
                                    from: 'storages',
                                    localField: 'storage',
                                    foreignField: '_id',
                                    as: 'storage',
                                },
                            },
                            {
                                $unwind: {
                                    path: '$storage',
                                    preserveNullAndEmptyArrays: true,
                                },
                            },
                        ],
                        as: 'images',
                    },
                },
                {
                    $lookup: {
                        from: 'orders',
                        let: { tourId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    $expr: {
                                        $and: [
                                            { $eq: ["$status", "success"] },
                                            { $eq: ["$product_id", "$$tourId"] },
                                            { $gte: ["$updated_at", from] },
                                            { $lte: ["$updated_at", to] },
                                        ]
                                    }
                                },
                            },
                            {
                                $group:
                                {
                                    _id: "$product_id",
                                    "total": { $sum: 1 },
                                    "price": { $sum: "$total" },
                                    "price_vn": { $sum: "$price.total_convert_vn" },
                                    "commission": { $sum: "$commission" },
                                    "pax": { $sum: "$pax" }
                                }
                            }
                            // { $project: { stock_item: 0, _id: 0 } }
                        ],
                        as: 'revenue',
                    },
                },
                {
                    $unwind: {
                        path: '$revenue',
                        preserveNullAndEmptyArrays: true,
                    },
                },
                {
                    $project: {
                        vendorId: 1,
                        price: 1,
                        commission: 1,
                        status: true,
                        created_at: 1,
                        updated_at: 1,
                        revenue: 1,
                        contents: 1,
                        images: 1,
                        is_active: 1,
                        is_hot: 1,
                        deleted_at: 1
                    },
                },
            );
            let pipelineData: any = [];
            let pipelineCount: any = [];

            if (filter?.name) {
                pipeline.push({
                    $match: {
                        $or: [
                            { [`contents.name`]: { $regex: new RegExp(filter?.name, 'i') } },
                        ],
                    },
                });
            }

            // const dataList: any = await this.main_repository.findAll(queryFilter, projection, options);


            pipelineData = [
                ...pipeline,
                {
                    $sort: {
                        updated_at: -1
                    }
                },
                {
                    $skip: Number(page > 0 ? (page - 1) * limit : 0),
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
            const [dataList, count] = await Promise.all([
                this.tourModel.aggregate(pipelineData),
                this.tourModel.aggregate(pipelineCount),
            ]);
            let data = dataList.map(item => this.genContentList(item, lang))
            // for await (const index of dataList) {
            //     const info = await this.genContentList(index, lang)
            //     data.push(info);
            // }
            return {
                count: count[0]?.total || 0,
                items: await Promise.all(data)
            } as any;
        } catch (error) {
            throw error;
        }
    }

    async findOne(id: IdMongodb) {
        try {
            const lang = I18nContext.current().lang;

            const tour: any = await this.tourModel.aggregate([
                {
                    $match: {
                        'deleted_at': null,
                        _id: new mongoose.Types.ObjectId(id as string)
                    },
                },
                {
                    $lookup: {
                        from: 'tourcontents',
                        let: { tourId: "$_id" },
                        pipeline: [
                            {
                                $match: {
                                    lang,
                                    $expr: {
                                        $eq: ["$tourId", "$$tourId"]
                                    }
                                },
                            },
                            // { $project: { stock_item: 0, _id: 0 } }
                        ],
                        as: 'contents',
                    },
                },
                {
                    $unwind: {
                        path: '$contents',
                        preserveNullAndEmptyArrays: true,
                    },
                },
                {
                    $lookup: {
                        from: 'files',
                        localField: 'images',
                        foreignField: '_id',
                        pipeline: [
                            {
                                $lookup: {
                                    from: 'storages',
                                    localField: 'storage',
                                    foreignField: '_id',
                                    as: 'storage',
                                },
                            },
                            {
                                $unwind: {
                                    path: '$storage',
                                    preserveNullAndEmptyArrays: true,
                                },
                            },
                        ],
                        as: 'images',
                    },
                },
                {
                    $lookup: {
                        from: 'tourtypes',
                        localField: 'type',
                        foreignField: '_id',
                        as: 'type',
                    },
                },
                {
                    $unwind: {
                        path: '$type',
                        preserveNullAndEmptyArrays: true,
                    },
                },
                {
                    $lookup: {
                        from: 'traveltypes',
                        localField: 'travel_type',
                        foreignField: '_id',
                        as: 'travel_type',
                    },
                },
                {
                    $lookup: {
                        from: 'files',
                        localField: 'shortVideo',
                        foreignField: '_id',
                        pipeline: [
                            {
                                $lookup: {
                                    from: 'storages',
                                    localField: 'storage',
                                    foreignField: '_id',
                                    as: 'storage',
                                },
                            },
                            {
                                $unwind: {
                                    path: '$storage',
                                    preserveNullAndEmptyArrays: true,
                                },
                            },
                        ],
                        as: 'shortVideo',
                    },
                },
                {
                    $lookup: {
                        from: 'vendors',
                        localField: 'vendorId',
                        foreignField: '_id',
                        as: 'vendorId',
                    },
                },
                {
                    $unwind: {
                        path: '$vendorId',
                        preserveNullAndEmptyArrays: true,
                    },
                },
                {
                    $lookup: {
                        from: 'langs',
                        localField: 'lang',
                        foreignField: 'slug',
                        as: 'langs',
                    },
                },
                { $limit: 1 }
            ]);
            if (tour) {
                return this.genContentParse(tour[0], lang);
            } else {
                return {};
            }
        } catch (error) {
            throw error;
        }
    }

    async findOneBySlug(slug: string) {
        try {
            const lang = I18nContext.current().lang;
            const tour: any = await this.main_repository.findOneByCondition({
                slug: slug
            });
            if (tour) {
                return await this.genContent(tour._id, lang);
            } else {
                return {};
            }
        } catch (error) {
            throw error;
        }
    }

    async createModify(create_dto: CreateTourDto, user): Promise<Tour> {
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
            const { name, description, content, highlight, vendorId, schedules, QandA, langs, extra_service, utilitiesIncluded_input, exclusionUtility_input, infoOther, images, shortVideo, prices, ...createDto } = create_dto
            const priceFirst = prices.length > 0 ? prices?.[0]?.price : 0;
            const slug = slugify(name.toLowerCase() || "", {
                remove: /[*+~.()'"!:@,/]/g,
                lower: true,
                trim: true
            })
            const contentS = htmlToText(description, {
                wordwrap: 220
            });
            const tour = await this.main_repository.create({
                ...createDto,
                slug: slug,
                price: priceFirst,
                images: images.map(item => (item?.id ? item?.id : item?._id)),
                shortVideo: shortVideo.map(item => (item?.id ? item?.id : item?._id)),
                lang: langs.map(item => {
                    if (typeof item == "string") {
                        return item
                    } else {
                        return item?.slug
                    }

                }),
                // content: {
                //     [lang]: {
                //         name: name,
                //         content: content,
                //         description: description,
                //         highlight: highlight,
                //         QandA: QandA,
                //         utilitiesIncluded_input,
                //         exclusionUtility_input
                //     }
                // },
                infoOther: infoOther,
                author: user?._id,
                vendorId: typeof vendorId == "string" && vendorId != "" ? vendorId : (vendorId?.id ? vendorId?.id : "6636ffce26ef61aee20172e2")
                //   role: user_role,
            });


            // Content
            await this.createContent({
                tourId: tour._id,
                name: name,
                description: description,
                content: contentS,
                highlight: highlight,
                exclusionUtility_input: exclusionUtility_input,
                utilitiesIncluded_input: utilitiesIncluded_input,
                QandA: QandA
            })

            if (extra_service) {
                extra_service.map(item => {
                    const { name, unit, ...content_before } = item;
                    this.service_service.create({
                        ...content_before,
                        content: {
                            [lang]: {
                                name: name,
                                unit
                            }
                        },
                        tourId: tour._id,
                    })
                })
            }

            if (schedules) {
                schedules.map(item => {
                    const { name, content, images, description, activities, time, food, ...content_before } = item;
                    this.schedule_service.create({
                        ...content_before,
                        images: images?.length > 0 ? images.map((i: any) => (i?.id ? i?.id : i?._id)) : null,
                        content: {
                            [lang]: {
                                name: name,
                                content: content,
                                description: description,
                                activities: activities,
                                time: time,
                                food
                            }
                        },
                        tourId: tour._id,
                    })
                })
            }

            if (prices) {
                prices.map(item => {
                    const { name, ...content } = item;
                    this.price_service.create({
                        ...content,
                        content: {
                            [lang]: {
                                name: name
                            }
                        },
                        tourId: tour._id,
                    })
                })
            }
            await Promise.all([
                await this.rabbitMqService.addQueueExchanges("tour", "tripadvisor", tour._id),
                await this.rabbitMqService.addQueueExchanges("tour", "google-map-review", tour._id)
            ])
            return true as any;
            // return await this.genContent(tour._id, lang);
        } catch (error) {
            throw error;
        }
    }

    async update_by(id: IdMongodb, update_dto: UpdateTourDto, user) {
        try {
            const lang = I18nContext.current().lang;
            const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new Tour();
            tour_check.author = tour.author;
            if (ability.can(Action.Update, tour_check)) {
                const { name, langs, description, utilitiesIncluded_input, extra_service, exclusionUtility_input, trip_advisor_url, content, highlight, QandA, vendorId, infoOther, images, shortVideo, schedules, prices, ...updatedto } = update_dto;
                let dataUpdate: any = updatedto;
                let dataContentUpdate: any = {};
                if (name) {
                    dataUpdate[`content.${lang}.name`] = name;
                    // if (lang == default_lang) {
                    //     const slug = slugify(name.toLowerCase() || "", {
                    //         remove: /[*+~.()'"!:@,/]/g,
                    //         lower: true,
                    //         trim: true
                    //     })
                    //     dataUpdate[`slug`] = slug;
                    // }
                }
                if (description) {
                    dataUpdate[`content.${lang}.description`] = description;
                }
                if (content) {
                    dataUpdate[`content.${lang}.content`] = content;
                }
                if (highlight) {
                    dataUpdate[`content.${lang}.highlight`] = highlight;
                }
                if (QandA) {
                    dataUpdate[`content.${lang}.QandA`] = QandA;
                }
                if (infoOther) {
                    dataUpdate[`content.${lang}.infoOther`] = infoOther;
                }
                if (utilitiesIncluded_input) {
                    dataUpdate[`content.${lang}.utilitiesIncluded_input`] = utilitiesIncluded_input;
                }
                if (exclusionUtility_input) {
                    dataUpdate[`content.${lang}.exclusionUtility_input`] = exclusionUtility_input;
                }
                if (images) {
                    dataUpdate[`images`] = images.map(item => typeof item == "string" ? item : (item?.id ? item?.id : item?._id));
                }
                if (shortVideo) {
                    dataUpdate[`shortVideo`] = shortVideo.map(item => typeof item == "string" ? item : (item?.id ? item?.id : item?._id));
                }
                if (vendorId) {
                    dataUpdate[`vendorId`] = typeof vendorId == "string" ? vendorId : (vendorId?.id ? vendorId?.id : vendorId?._id);
                }
                if (update_dto?.trip_advisor_url && update_dto?.update_trip_advisor_url == true) {
                    await this.rabbitMqService.addQueueExchanges("tour", "tripadvisor", tour._id)
                }
                if (update_dto?.widget_url && update_dto?.update_google_map_url == true) {
                    await this.rabbitMqService.addQueueExchanges("tour", "google-map-review", tour._id)
                }
                if (update_dto?.prices) {
                    const priceFirst = prices.length > 0 ? prices?.[0]?.price : 0;
                    dataUpdate[`price`] = priceFirst
                }
                if (langs) {
                    dataUpdate.langs = langs.map(item => {
                        if (typeof item == "string") {
                            return item
                        } else {
                            return item?.slug
                        }

                    })
                }

                if (dataUpdate) {
                    await this.main_repository.updateMo(id, dataUpdate as any);
                }

                const contentS = htmlToText(description, {
                    wordwrap: 220
                });
                await this.createContent({
                    tourId: tour._id,
                    name: name,
                    description: description,
                    content: contentS,
                    highlight: highlight,
                    exclusionUtility_input: exclusionUtility_input,
                    utilitiesIncluded_input: utilitiesIncluded_input,
                    QandA: QandA
                })

                if (extra_service) {
                    const listService = await this.service_service.findByLangAndTourId(id);
                    const [listServiceDelete, listServiceNew, listServiceUpdate] = await Promise.all([
                        listService.filter(function (v: any) {
                            return extra_service.every((n: any) => n?.id !== v?._id.toString())
                        }),
                        extra_service.filter(function (v: any) {
                            return v?.id ? false : true
                        }),
                        extra_service.filter(function (v: any) {
                            return v?.id ? listService.some((n: any) => v?.id == n?._id.toString()) : false
                        })
                    ]);
                    await Promise.all([
                        listServiceUpdate.map(async (v: any) => {
                            const { id, name, unit, ...contentServiceUpdateItem } = v
                            let serviceUpdateItem: any = contentServiceUpdateItem;
                            if (name) {
                                serviceUpdateItem[`content.${lang}.name`] = name;
                            }
                            if (unit) {
                                serviceUpdateItem[`content.${lang}.unit`] = unit;
                            }
                            if (serviceUpdateItem) {
                                await this.service_service.update(id, serviceUpdateItem);
                            }
                        }),
                        listServiceNew.map(async (v: any) => {
                            const { id, name, unit, ...contentServiceUpdateItem } = v
                            await this.service_service.create({
                                ...contentServiceUpdateItem,
                                content: {
                                    [lang]: {
                                        name: name,
                                        unit
                                    }
                                },
                                tourId: tour._id,
                            });
                        }),
                        listServiceDelete.map(async (v: any) => {
                            await this.service_service.delete(v._id, user);
                        }),
                    ]);
                }

                if (prices) {
                    const listPrice = await this.price_service.findByLangAndTourId(id);
                    const [listPriceDelete, listPriceNew, listPriceUpdate] = await Promise.all([
                        listPrice.filter(function (v: any) {
                            return prices.every((n: any) => n?.id !== v?._id.toString())
                        }),
                        prices.filter(function (v: any) {
                            return v?.id ? false : true
                        }),
                        prices.filter(function (v: any) {
                            return v?.id ? listPrice.some((n: any) => v?.id == n?._id.toString()) : false
                        })
                    ]);
                    await Promise.all([
                        listPriceUpdate.map(async (v: any) => {
                            const { id, name, ...contentPriceUpdateItem } = v
                            let priceUpdateItem: any = contentPriceUpdateItem;
                            if (name) {
                                priceUpdateItem[`content.${lang}.name`] = name;
                            }
                            if (priceUpdateItem) {
                                await this.price_service.update(id, priceUpdateItem);
                            }
                        }),
                        listPriceNew.map(async (v: any) => {
                            const { id, name, ...contentPriceUpdateItem } = v
                            await this.price_service.create({
                                ...contentPriceUpdateItem,
                                content: {
                                    [lang]: {
                                        name: name,
                                    }
                                },
                                tourId: tour._id,
                            });
                        }),
                        listPriceDelete.map(async (v: any) => {
                            await this.price_service.delete(v._id, user);
                        }),
                    ]);
                }

                if (schedules) {
                    const listSchedule = await this.schedule_service.findByLangAndTourId(id);
                    const [listScheduleDelete, listScheduleNew, listScheduleUpdate] = await Promise.all([
                        listSchedule.filter(function (v: any) {
                            return schedules.every((n: any) => n?.id !== v?._id.toString())
                        }),
                        schedules.filter(function (v: any) {
                            return v?.id ? false : true
                        }),
                        schedules.filter(function (v: any) {
                            return v?.id ? listSchedule.some((n: any) => v?.id == n?._id.toString()) : false
                        })
                    ]);
                    await Promise.all([
                        listScheduleUpdate.map(async (v: any) => {
                            const { id, name, images, content, description, activities, food, time, ...contentScheduleUpdateItem } = v
                            let scheduleUpdateItem: any = contentScheduleUpdateItem;
                            if (name) {
                                scheduleUpdateItem[`content.${lang}.name`] = name;
                            }
                            if (content) {
                                scheduleUpdateItem[`content.${lang}.content`] = content;
                            }
                            if (description) {
                                scheduleUpdateItem[`content.${lang}.description`] = description;
                            }
                            if (activities) {
                                scheduleUpdateItem[`content.${lang}.activities`] = activities;
                            }
                            if (time) {
                                scheduleUpdateItem[`content.${lang}.time`] = time;
                            }
                            if (food) {
                                scheduleUpdateItem[`content.${lang}.food`] = food;
                            }
                            if (images) {
                                scheduleUpdateItem.images = images.map(k => (k?.id ? k?.id : k?._id));
                            }
                            if (scheduleUpdateItem) {
                                await this.schedule_service.update(id, scheduleUpdateItem);
                            }
                        }),
                        listScheduleNew.map(async (v: any) => {
                            const { id, name, images, content, description, time, food, activities, ...contentScheduleUpdateItem } = v
                            await this.schedule_service.create({
                                ...contentScheduleUpdateItem,
                                images: images.map((i: any) => (i?.id ? i?.id : i?._id)),
                                content: {
                                    [lang]: {
                                        name: name,
                                        content: content,
                                        description: description,
                                        activities: activities,
                                        time: time,
                                        food
                                    }
                                },
                                tourId: tour._id,
                            });
                        }),
                        listScheduleDelete.map(async (v: any) => {
                            await this.schedule_service.delete(v._id, user);
                        }),
                    ]);

                }

                return await this.genContent(id, lang);
            } else {
                throw new BadRequestException('Wrong permission!!', 'not-permission');
            }
            // const tour = await this.main_repository.create(create_dto);
            // return tour as TourType;
        } catch (error) {
            throw error;
        }
    }

    async active(id: IdMongodb, user) {
        try {
            return this.main_repository.active(id);
        } catch (error) {
            throw error;
        }
    }

    async delete(id: IdMongodb, user) {
        try {
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new Tour();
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
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new Tour();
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

    async genContentList(tour_before: any, lang: string) {
        return {
            _id: tour_before?._id,
            id: tour_before?._id,
            slug: tour_before?.slug,
            name: tour_before?.contents?.name,
            price: tour_before?.price,
            commission: tour_before?.commission,
            revenue: tour_before?.revenue,
            vendorId: tour_before?.vendorId,
            created_at: tour_before?.created_at,
            updated_at: tour_before?.updated_at,
            status: tour_before?.status,
            is_active: tour_before?.is_active,
            images: tour_before?.images,
            deleted_at: tour_before?.deleted_at,
        };
    }

    async genContent(id: IdMongodb, lang: string) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const tour_before: any = await this.main_repository.findOneById(id);
        const [
            // content_before,
            schedule_beforce,
            price_before,
            service_before,
            content
        ] = await Promise.all([
            // this.content_service.findByLangAndTourId(tour_before._id, lang),
            this.schedule_service.findByLangAndTourId(tour_before._id),
            this.price_service.findByLangAndTourId(tour_before._id),
            this.service_service.findByLangAndTourId(tour_before._id),
            this.tourContentModel.findOne({
                tourId: id,
                lang: lang
            })
        ]);
        const content_detail = tour_before.toJSON();
        let content_detail_lang: any = {};
        return {
            ...content_detail,
            schedules: schedule_beforce.map((i: any) => {
                const content_detail_schedules = i.toJSON();
                let content_detail_lang: any = {};
                if (lang == default_lang) {
                    content_detail_lang = content_detail_schedules?.content.hasOwnProperty(`${lang}`) ? content_detail_schedules?.content[`${lang}`] : {};
                } else {
                    content_detail_lang = content_detail_schedules?.content.hasOwnProperty(`${lang}`) ? content_detail_schedules?.content[`${lang}`] : content_detail_schedules?.content[`${default_lang}`];
                }
                return {
                    ...content_detail_schedules,
                    name: content_detail_lang?.name,
                    content: content_detail_lang?.content,
                    description: content_detail_lang?.description,
                    activities: content_detail_lang?.activities,
                    time: content_detail_lang?.time,
                    food: content_detail_lang?.food,
                }
            }),
            prices: price_before.map((i: any) => {
                const content_detail_price = i.toJSON();
                let content_detail_price_lang: any = {};
                if (lang == default_lang) {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : {};
                } else {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : content_detail_price?.content[`${default_lang}`];
                }
                return {
                    ...content_detail_price,
                    name: content_detail_price_lang?.name,
                }
            }),
            extra_service: service_before.map((i: any) => {
                const content_detail_service = i.toJSON();
                let content_detail_service_lang: any = {};
                if (lang == default_lang) {
                    content_detail_service_lang = content_detail_service?.content.hasOwnProperty(`${lang}`) ? content_detail_service?.content[`${lang}`] : {};
                } else {
                    content_detail_service_lang = content_detail_service?.content.hasOwnProperty(`${lang}`) ? content_detail_service?.content[`${lang}`] : content_detail_service?.content[`${default_lang}`];
                }
                return {
                    ...content_detail_service,
                    name: content_detail_service_lang?.name,
                    unit: content_detail_service_lang?.unit,
                }
            }),
            name: content_detail_lang?.name,
            description: content_detail_lang?.description,
            content: content_detail_lang?.content,
            highlight: content_detail_lang?.highlight,
            QandA: content_detail_lang?.QandA,
            infoOther: content_detail_lang?.infoOther,
            utilitiesIncluded_input: content_detail_lang?.utilitiesIncluded_input,
            exclusionUtility_input: content_detail_lang?.exclusionUtility_input,
        };
    }

    async genContentParse(data, lang: string) {
        const default_lang = this.configService.getOrThrow('FALLBACK_LANGUAGE');
        const [
            // content_before,
            schedule_beforce,
            price_before,
            service_before
        ] = await Promise.all([
            // this.content_service.findByLangAndTourId(tour_before._id, lang),
            this.schedule_service.findByLangAndTourId(data._id, null, {
                sort: {
                    created_at: 1
                }
            }),
            this.price_service.findByLangAndTourId(data._id),
            this.service_service.findByLangAndTourId(data._id),
        ]);
        const content_detail = data;
        return {
            ...content_detail,
            schedules: schedule_beforce.map((i: any) => {
                const content_detail_schedules = i.toJSON();
                let content_detail_lang: any = {};
                if (lang == default_lang) {
                    content_detail_lang = content_detail_schedules?.content.hasOwnProperty(`${lang}`) ? content_detail_schedules?.content[`${lang}`] : {};
                } else {
                    content_detail_lang = content_detail_schedules?.content.hasOwnProperty(`${lang}`) ? content_detail_schedules?.content[`${lang}`] : content_detail_schedules?.content[`${default_lang}`];
                }
                return {
                    ...content_detail_schedules,
                    name: content_detail_lang?.name,
                    content: content_detail_lang?.content,
                    description: content_detail_lang?.description,
                    activities: content_detail_lang?.activities,
                    time: content_detail_lang?.time,
                    food: content_detail_lang?.food,
                }
            }),
            prices: price_before.map((i: any) => {
                const content_detail_price = i.toJSON();
                let content_detail_price_lang: any = {};
                if (lang == default_lang) {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : {};
                } else {
                    content_detail_price_lang = content_detail_price?.content.hasOwnProperty(`${lang}`) ? content_detail_price?.content[`${lang}`] : content_detail_price?.content[`${default_lang}`];
                }
                return {
                    ...content_detail_price,
                    name: content_detail_price_lang?.name,
                }
            }),
            extra_service: service_before.map((i: any) => {
                const content_detail_service = i.toJSON();
                let content_detail_service_lang: any = {};
                if (lang == default_lang) {
                    content_detail_service_lang = content_detail_service?.content.hasOwnProperty(`${lang}`) ? content_detail_service?.content[`${lang}`] : {};
                } else {
                    content_detail_service_lang = content_detail_service?.content.hasOwnProperty(`${lang}`) ? content_detail_service?.content[`${lang}`] : content_detail_service?.content[`${default_lang}`];
                }
                return {
                    ...content_detail_service,
                    name: content_detail_service_lang?.name,
                    unit: content_detail_service_lang?.unit,
                }
            }),
            name: data?.contents?.name,
            description: data?.contents?.description,
            content: data?.contents?.content,
            highlight: data?.contents?.highlight,
            QandA: data?.contents?.QandA,
            infoOther: data?.infoOther,
            utilitiesIncluded_input: data?.contents?.utilitiesIncluded_input,
            exclusionUtility_input: data?.contents?.exclusionUtility_input,
            contents: undefined
        };
    }

    async getTourByTravelType(id: IdMongodb, limit = 6) {
        try {
            const lang = I18nContext.current().lang;
            let data = [];
            const tours: any = await this.main_repository.findAllNoCount({
                travel_type: id,
                is_active: true
            }, null, {
                limit: limit
            });
            if (tours) {
                for (let index = 0; index < tours.length; index++) {
                    const element = tours[index];
                    const info = await this.genContent(element, lang)
                    data.push(info);
                }
            }
            return data;
        } catch (error) {
            throw error;
        }
    }

    async createContent({
        name,
        description,
        content,
        QandA,
        tourId,
        highlight,
        utilitiesIncluded_input,
        exclusionUtility_input
    }) {
        const data = {
            name,
            description,
            content,
            QandA,
            highlight,
            keysearch: slugify(name.toLowerCase() || "", ""),
            utilitiesIncluded_input,
            exclusionUtility_input
        }
        await Promise.all([
            this.createContentTranslate({
                ...data,
                tourId
            }, "en", "en"),
            // this.createContentTranslate({
            //     ...data,
            //     tourId
            // }, "vi", "vn"),
            // this.createContentTranslate({
            //     ...data,
            //     tourId
            // }, "zh", "cn"),
            // this.createContentTranslate({
            //     ...data,
            //     tourId
            // }, "ko", "kr")
        ])

    }

    async createContentTranslate({
        name,
        description,
        content,
        QandA,
        tourId,
        highlight,
        utilitiesIncluded_input,
        exclusionUtility_input
    }, lang: string, langInsert: string) {
        if (langInsert === "en") {
            const data = {
                tourId: tourId,
                lang: langInsert,
                name,
                description,
                content,
                keysearch: slugify(name.toLowerCase() || "", ""),
                highlight,
                utilitiesIncluded_input,
                exclusionUtility_input,
                QandA,
            }
            const checkCN = await this.tourContentModel.findOne({
                tourId: tourId,
                lang: "en",
            })

            if (!checkCN) {
                await this.tourContentModel.create(data)
            } else {
                await this.tourContentModel.findByIdAndUpdate(checkCN._id, data)
            }
        } else {
            const nameT = await this.translateClient.translate(name, lang);
            const descriptionT = await this.translateClient.translate(description, lang);
            const contentT = await this.translateClient.translate(content, lang);
            const keywordSearch = slugify(nameT[0].toLowerCase() || "", "")
            const _highlight = await Promise.all(highlight.map(i => this.translateClient.translate(i, lang)))
            const _utilitiesIncluded_input = await Promise.all(utilitiesIncluded_input.map(i => this.translateClient.translate(i, lang)))
            const _exclusionUtility_input = await Promise.all(exclusionUtility_input.map(i => this.translateClient.translate(i, lang)))
            let _QandA = [];
            for await (const index of QandA) {
                const [translation] = await this.translateClient.translate([
                    index.question,
                    index.answer
                ], 'vi')
                _QandA.push({
                    question: translation[0],
                    answer: translation[1]
                })
            }

            const dataVN = {
                tourId: tourId,
                lang: langInsert,
                name: nameT[0],
                description: descriptionT[0],
                content: contentT[0],
                keysearch: keywordSearch,
                highlight: _highlight.map(item => item[0]),
                exclusionUtility_input: _exclusionUtility_input.map(item => item[0]),
                utilitiesIncluded_input: _utilitiesIncluded_input.map(item => item[0]),
                QandA: _QandA
            }
            const checkCN = await this.tourContentModel.findOne({
                tourId: tourId,
                lang: langInsert,
            })

            if (!checkCN) {
                await this.tourContentModel.create(dataVN)
            } else {
                await this.tourContentModel.findByIdAndUpdate(checkCN._id, dataVN)
            }
        }

    }
}
