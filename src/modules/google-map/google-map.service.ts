import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { AxiosError } from 'axios';
import { catchError, firstValueFrom } from 'rxjs';

@Injectable()
export class GoogleMapService {
    constructor(
        private readonly httpService: HttpService,
        private readonly config_service: ConfigService,
    ) {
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

    async placesSearchText(
        textQuery: string,
    ): Promise<any> {
        if (textQuery) {
            const GOOGLE_MAP_API_KEY = this.config_service.get("GOOGLE_MAP_API_KEY")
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
            if (data?.places) {
                return data?.places;
            } else {
                return []
            }
        } else {
            return []
        }
    }

    async getReviewGoogleByPlaceId(
        id: string,
    ): Promise<any> {
        if (id) {
            const GOOGLE_MAP_API_KEY = this.config_service.get("GOOGLE_MAP_API_KEY")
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
}
