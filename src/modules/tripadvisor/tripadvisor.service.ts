import { Inject, Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { Nack, RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { ToursService } from '@modules/tours/tours.service';
import { ToursRepositoryInterface } from '@modules/tours/interfaces/tours.interface';
import { ConfigService } from '@nestjs/config';
import { ApifyClient } from 'apify-client';
import { CACHE_MANAGER, Cache } from '@nestjs/cache-manager';
import { IdMongodb } from '@modules/shared/types/common.type';

@Injectable()
export class TripadvisorService {
    constructor(
        @Inject('ToursRepositoryInterface')
        private readonly tour_repository: ToursRepositoryInterface,
        private readonly httpService: HttpService,
        private readonly tourService: ToursService,
        private readonly configService: ConfigService,
        @Inject(CACHE_MANAGER)
        private cacheService: Cache,
    ) {

    }

    @RabbitSubscribe({
        exchange: 'tour',
        routingKey: 'tripadvisor',
        queue: 'tour',
    })
    async handleTripadvisor(msg) {
        console.log('msg',msg);
        // try {
            const Apify_Client_Token = await this.configService.get("Apify_Client_Token")
            const infoTripadvisor = await this.tour_repository.findOneById(msg)
            if (infoTripadvisor?.trip_advisor_url) {
                const client = new ApifyClient({
                    token: Apify_Client_Token,
                });
                console.log('Apify_Client_Token',Apify_Client_Token);
                console.log('infoTripadvisor?.trip_advisor_url',infoTripadvisor?.trip_advisor_url);
                const input = {
                    "startUrls": [
                        {
                            "url": infoTripadvisor?.trip_advisor_url,
                            "method": "GET"
                        }
                    ],
                    "max_results": 100
                };

                const run = await client.actor("LdYxkaOc31nTqXDki").call(input);
                // tien hanh tao moi
                if (run?.defaultDatasetId) {
                    await this.tour_repository.update(infoTripadvisor?._id, {
                        trip_advisor_data: {
                            defaultDatasetId: run?.defaultDatasetId
                        }
                    })
                }
            }
            // return new Nack(true);
        // } catch (error) {
        //     console.log('error', error);
        // }
    }

    async getReview(id: IdMongodb) {
        try {
            const Apify_Client_Token = await this.configService.get("Apify_Client_Token")
            const infoTripadvisor = await this.tour_repository.findOneById(id)
            if (infoTripadvisor?.trip_advisor_data?.defaultDatasetId) {
                const dataCache = await this.cacheService.get(
                    `tour-tripadvisor-${id}-${infoTripadvisor?.trip_advisor_data?.defaultDatasetId}`,
                );
                if (dataCache) {
                    return dataCache;
                } else {
                    const { data } = await this.httpService.axiosRef.get(`https://api.apify.com/v2/datasets/${infoTripadvisor?.trip_advisor_data?.defaultDatasetId}/items?token=${Apify_Client_Token}`);
                    if (data) {
                        await this.cacheService.set(
                            `tour-tripadvisor-${id}-${infoTripadvisor?.trip_advisor_data?.defaultDatasetId}`,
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
