import { BadRequestException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Tour } from './entities/tour.entity';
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

@Injectable()
export class ToursService extends BaseServiceAbstract<Tour> {
    constructor(
        @Inject('ToursRepositoryInterface')
        private readonly main_repository: ToursRepositoryInterface,
        // @Inject('TourContentRepositoryInterface')
        // private readonly content_repository: TourContentRepositoryInterface,
        private caslAbilityFactory: CaslAbilityFactory,
        private readonly content_service: TourContentService,
        private readonly schedule_service: TourScheduleService,
        private readonly price_service: TourPriceService,
    ) {
        super(main_repository);
    }

    // async findAll(
    //     filter?: object,
    //     projection?: string
    // ) {
    //     return await this.tour_repository.findAllWithSubFields(
    //         filter,
    //         projection,
    //         ['role'],
    //     );
    // }

    async findOne(id: IdMongodb) {
        try {
            const lang = I18nContext.current().lang;
            const tour: any = await this.main_repository.findOneById(id);
            if (tour) {
                return await this.genContent(id, lang);
            } else {
                throw new NotFoundException();
            }
        } catch (error) {
            throw error;
        }
    }

    async create(create_dto: CreateTourDto): Promise<Tour> {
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
            const { name, description, content, highlight, schedule, price, ...createDto } = create_dto
            const tour = await this.main_repository.create({
                ...createDto,
                content: {
                    [lang]: {
                        name: name,
                        content: content,
                        description: description,
                        highlight: highlight
                    }
                },
                //   role: user_role,
            });


            if (schedule) {
                schedule.map(item => {
                    const { name, content, description, activities, ...content_before } = item;
                    this.schedule_service.create({
                        ...content_before,
                        content: {
                            [lang]: {
                                name: name,
                                content: content,
                                description: description,
                                activities: activities
                            }
                        },
                        tourId: tour._id,
                    })
                })
            }

            if (price) {
                price.map(item => {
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

            return await this.genContent(tour._id, lang);
        } catch (error) {
            throw error;
        }
    }

    async update_by(id: IdMongodb, update_dto: UpdateTourDto, user) {
        try {
            const lang = I18nContext.current().lang;
            const ability = this.caslAbilityFactory.createForUser(user);
            const tour = await this.main_repository.findOneById(id)
            const tour_check = new Tour();
            tour_check.author = tour.author;
            if (ability.can(Action.Update, tour_check)) {
                const { name, description, content, highlight, schedule, price, ...updatedto } = update_dto;
                let dataUpdate: any = updatedto;
                if (name) {
                    dataUpdate[`content.${lang}.name`] = name;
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
                if (dataUpdate) {
                    await this.main_repository.updateMo(id, dataUpdate as any);
                }

                if (price) {
                    const listPrice = await this.price_service.findByLangAndTourId(id);
                    const [listPriceDelete, listPriceNew, listPriceUpdate] = await Promise.all([
                        listPrice.filter(function (v: any) {
                            return price.every((n: any) => n?.id !== v?._id.toString())
                        }),
                        price.filter(function (v: any) {
                            return v?.id ? false : true
                        }),
                        price.filter(function (v: any) {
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

                if (schedule) {
                    const listSchedule = await this.schedule_service.findByLangAndTourId(id);
                    const [listScheduleDelete, listScheduleNew, listScheduleUpdate] = await Promise.all([
                        listSchedule.filter(function (v: any) {
                            return schedule.every((n: any) => n?.id !== v?._id.toString())
                        }),
                        schedule.filter(function (v: any) {
                            return v?.id ? false : true
                        }),
                        schedule.filter(function (v: any) {
                            return v?.id ? listSchedule.some((n: any) => v?.id == n?._id.toString()) : false
                        })
                    ]);
                    await Promise.all([
                        listScheduleUpdate.map(async (v: any) => {
                            const { id, name, content, description, activities, ...contentScheduleUpdateItem } = v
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
                            if (scheduleUpdateItem) {
                                await this.schedule_service.update(id, scheduleUpdateItem);
                            }
                        }),
                        listScheduleNew.map(async (v: any) => {
                            const { id, name, content, description, activities, ...contentScheduleUpdateItem } = v
                            await this.schedule_service.create({
                                ...contentScheduleUpdateItem,
                                content: {
                                    [lang]: {
                                        name: name,
                                        content: content,
                                        description: description,
                                        activities: activities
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


    async genContent(id: IdMongodb, lang: string) {
        const tour_before: any = await this.main_repository.findOneById(id);
        const [
            // content_before,
            schedule_beforce, price_before] = await Promise.all([
                // this.content_service.findByLangAndTourId(tour_before._id, lang),
                this.schedule_service.findByLangAndTourId(tour_before._id),
                this.price_service.findByLangAndTourId(tour_before._id),
            ]);
        return {
            ...tour_before.toJSON(),
            schedules: schedule_beforce.map((i: any) => i.toJSON()),
            prices: price_before.map((i: any) => i.toJSON()),
            // content: {
            //     name: content_before.name,
            //     description: content_before.description,
            //     content: content_before.content,
            //     highlight: content_before.highlight,
            // },
        };
    }
}
