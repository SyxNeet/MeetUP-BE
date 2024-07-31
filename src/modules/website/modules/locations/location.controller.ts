import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { BookmarkService } from '@modules/bookmark/bookmark.service';
import { OrderService } from '@modules/orders/order.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import {
    Controller,
    Get,
    Param,
    Post,
    Query,
    Request,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AppLocationService } from './location.service';
import { RelatedDto } from '@modules/app/dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { RequestHeader } from '@modules/shared/decorators/request-header.decorator';
import { GetTourGiftDto } from '../tours/dto/req.tourgift.dto';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppLocationController {
    constructor(
        private readonly mainService: AppLocationService,
    ) { }

    @Get('location')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getLocation(
        @Request() req,
        @Query() query: RelatedDto,
    ): Promise<any> {
        const { user } = req
        return this.mainService.serviceGetLocation(query, user);
    }



    @Get('location/:id/weather')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getLocationWeather(
        @Param('id') id: IdMongodb,
        @Request() req,
    ): Promise<any> {
        const { user } = req
        return this.mainService.getLocationWeatherById(id);
    }

    @Get('location/:id/another')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getLocationEelated(
        @Param('id') id: IdMongodb,
        @Request() req,
        @Query() query: RelatedDto,
    ): Promise<any> {
        const { user } = req
        return this.mainService.serviceGetLocation(query, user, {
            block: id
        });
    }

    @Get('location/:id/gift')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getLocationGiftById(
        @Param('id') id: IdMongodb,
        @Request() req,
        @Query() query: GetTourGiftDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.mainService.getLocationGiftById(id, query, {
            curency,
            user
        });
    }

    @Get('location/:id')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getLocationById(
        @Param('id') id: IdMongodb,
        @Request() req,
    ): Promise<any> {
        const { user } = req
        return this.mainService.getLocationById(id, user);
    }
}
