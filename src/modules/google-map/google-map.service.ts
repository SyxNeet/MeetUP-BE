import { HttpService } from '@nestjs/axios';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosError } from 'axios';
import { catchError, firstValueFrom } from 'rxjs';
import { ResMapPlaceList } from './dto/res.map.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ToursService } from '@modules/tours/tours.service';
import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { ApifyClient } from 'apify-client';

@Injectable()
export class GoogleMapService {
    private client: ApifyClient;
    constructor(
        private readonly httpService: HttpService,
        private readonly configService: ConfigService,
        @Inject('ToursRepositoryInterface')
        private readonly tour_repository: ToursRepositoryInterface,
        private readonly tourService: ToursService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,
    ) {
        const token = this.configService.get<string>('Apify_Client_Token_NEW');
        if (!token) {
            throw new Error('Apify Token is missing in .env file');
        }

        this.client = new ApifyClient({ token });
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

    async placesSearchGoogleText(
        textQuery: string,
    ): Promise<any> {
        if (textQuery) {
            const GOOGLE_MAP_API_KEY = this.configService.get("GOOGLE_MAP_API_KEY")
            const { data } = await firstValueFrom(
                this.httpService.post(`https://places.googleapis.com/v1/places:searchText`, {
                    "textQuery": textQuery,
                    "pageSize": 5
                }, {
                    headers: {
                        "X-Goog-FieldMask": "places.id,places.displayName,places.formattedAddress,places.types,places.websiteUri,places.location", // *
                        "X-Goog-Api-Key": GOOGLE_MAP_API_KEY,
                    }
                })
            );
            console.log('data-places', data);
            if (data?.places) {
                return data?.places;
            } else {
                return []
            }
        } else {
            return []
        }
    }

    // async getReviewGoogleByPlaceId(
    //     id: string,
    // ): Promise<any> {
    //     if (id) {
    //         const GOOGLE_MAP_API_KEY = this.configService.get("GOOGLE_MAP_API_KEY")
    //         const { data } = await firstValueFrom(
    //             this.httpService.get(`https://places.googleapis.com/v1/places/` + id, {
    //                 headers: {
    //                     "X-Goog-FieldMask": "formattedAddress,displayName,reviews,rating,userRatingCount", // *
    //                     "X-Goog-Api-Key": GOOGLE_MAP_API_KEY,
    //                 }
    //             })
    //         );
    //         if (data) {
    //             return data;
    //         } else {
    //             return {}
    //         }
    //     } else {
    //         return {}
    //     }
    // }

    async getReviewGoogleByPlaceId(
        id: string,
    ): Promise<any> {
        if (id) {
            const GOOGLE_MAP_API_KEY = this.configService.get("GOOGLE_MAP_API_KEY")
            const { data } = await firstValueFrom(
                this.httpService.get(`https://places.googleapis.com/v1/places/` + id, {
                    headers: {
                        "X-Goog-FieldMask": "formattedAddress,displayName,reviews,rating,userRatingCount", // *
                        "X-Goog-Api-Key": GOOGLE_MAP_API_KEY,
                    }
                })
            );
            if (data) {
                return data;
            } else {
                return {}
            }
        } else {
            return {}
        }
    }


    async placesSearchText(
        textQuery: string,
    ): Promise<any> {
        if (textQuery) {
            const { data } = await firstValueFrom(
                this.httpService.get(`http://api.map4d.vn/sdk/autosuggest?text=${textQuery}&key=1c8b8ea60fc92113256a95dd0ba9702f`)
            );
            if (data?.code === "ok") {
                return data?.result.map(item => new ResMapPlaceList(item));
            } else {
                return []
            }
        } else {
            return []
        }
    }


    @RabbitSubscribe({
        exchange: 'tour',
        routingKey: 'google-map-review',
        queue: 'tour-google-map-review',
    })
    async handleGoogleReview(msg) {
        try {
            const infoTour = await this.tour_repository.findOneById(msg)
            if (infoTour?.widget_url) {
                const input = {
                    "language": "en",
                    "maxReviews": 100,
                    "personalData": true,
                    "startUrls": [
                        {
                            "url": infoTour?.widget_url
                        }
                    ]
                };

                const run = await this.client.actor("Xb8osYTtOjlsgI6k9").call(input);
                // tien hanh tao moi
                if (run?.defaultDatasetId) {
                    await this.tour_repository.update(infoTour?._id, {
                        google_review_data: {
                            defaultDatasetId: run?.defaultDatasetId
                        }
                    })
                }
            }
            // return new Nack(true);
        } catch (error) {
            console.log('error', error);
        }
    }

    async getReview(id: IdMongodb) {
        try {
            const Apify_Client_Token = await this.configService.get("Apify_Client_Token_NEW")
            const infoTripadvisor = await this.tour_repository.findOneById(id)
            if (infoTripadvisor?.google_review_data?.defaultDatasetId) {
                const dataCache = await this.cacheService.get(
                    `tour-google-review-${id}-${infoTripadvisor?.google_review_data?.defaultDatasetId}`,
                );
                if (dataCache) {
                    return dataCache;
                } else {
                    const { data } = await this.httpService.axiosRef.get(`https://api.apify.com/v2/datasets/${infoTripadvisor?.google_review_data?.defaultDatasetId}/items?token=${Apify_Client_Token}`);
                    if (data) {
                        await this.cacheService.set(
                            `tour-google-review-${id}-${infoTripadvisor?.google_review_data?.defaultDatasetId}`,
                            data,
                            30 * 24 * 60 * 60 * 1000,
                        );
                        return data;
                    } else {
                        return []
                    }
                }
            } else {
                return []
            }
            // return new Nack(true);
        } catch (error) {
            console.log('error', error);
            return []
        }
    }
}
