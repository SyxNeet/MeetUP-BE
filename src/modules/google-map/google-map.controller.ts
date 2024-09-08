import { IdMongodb } from '@modules/shared/types/common.type';
import {
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Post,
    Query,
    Request
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { GoogleMapService } from './google-map.service';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { GetMapPlaceDto } from './dto/get-map.dto';
import { catchError, firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import { RabbitMqService } from '@modules/rabbitmq/rabbitmq.service';
import slugify from 'slugify';

const className = 'google-map';
@ApiTags(className)
@Controller(className)
export class GoogleMapController {
    constructor(
        private config_service: ConfigService,
        private readonly mainService: GoogleMapService,
        private readonly httpService: HttpService,
        private readonly rabbitMqService: RabbitMqService
    ) { }

    @Get()
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async findAll(
        @Query() query: GetMapPlaceDto,
        @Request() req
    ): Promise<any> {
        const { queryText, type = "textquery" } = query
        // const GOOGLE_MAP_API_KEY = this.config_service.get("GOOGLE_MAP_API_KEY")
        // const { data } = await firstValueFrom(
        //     this.httpService.get(`https://places.googleapis.com/v1/places:searchText?query=${queryText}&inputtype=${type}&key=${GOOGLE_MAP_API_KEY}`).pipe(
        //         catchError((error: AxiosError) => {
        //             throw 'An error happened!';
        //         }),
        //     ),
        // );
        // return data;
        return this.mainService.placesSearchText(queryText);
    }

    @Get(":id")
    async getGoogleReview(
        @Param('id') id: string,
        @Request() req
    ): Promise<any> {
        // const name = "Hanoi Countryside Motorbike/ Jeep/ Vintage Vespa/ Bicycle Tour Half Day";
        // const slug = slugify(name.toLowerCase() || "", {
        //     remove: /[*+~.()'"!:@,/]/g,
        //     lower: true,
        //     trim: true
        // })
        return this.mainService.getReview(id);
    }

    @Post(":id")
    async add(
        @Param('id') id: string
    ): Promise<any> {
        await this.rabbitMqService.addQueueExchanges("tour", "google-map-review", id)

        return true;
    }
}
