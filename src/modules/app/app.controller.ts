import {
    Body,
    Controller,
    Delete,
    Get,
    Headers,
    Param,
    Post,
    Query,
    Request,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import { BookmarkPaginateDto, RelatedDto, ReviewOverviewDto, SearchDto } from './dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { AppCreateOrderDto } from './dto/app-create-order.dto';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { RequestHeaders } from 'src/decorators/request-headers.decorator';
import { RequestHeader } from '@modules/shared/decorators/request-header.decorator';
import { OrderService } from '@modules/orders/order.service';
import { BookmarkService } from '@modules/bookmark/bookmark.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppController {
    constructor(
        private readonly mainService: AppService,
        private readonly order_service: OrderService,
        private readonly bookmark_service: BookmarkService,
        private readonly weather_service: ToursWeatherService,
    ) { }


    @Get('home')
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async home(): Promise<any> {
        return this.mainService.getHome();
    }

    @Get('home-tour')
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async homeTour(): Promise<any> {
        return this.mainService.getHomeTour();
    }

    @Get('tours/detail/:id')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getTourById(
        @Param('id') id: IdMongodb,
        @Request() req,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.mainService.getTourById(id, {
            curency,
            user
        });
    }

    @Get('tours/detail/:id/reviews')
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async getTourReviewByIdOverview(
        @Param('id') id: IdMongodb,
        @Query() query: ReviewOverviewDto,
        @Request() req
    ): Promise<any> {
        const { limit = '5', page = '1' } = query
        return this.mainService.getTourReviewByIdOverview(id, { limit, skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0 });
    }

    @Get('tours/detail/:id/weather')
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async getTourWeatherById(
        @Param('id') id: IdMongodb,
        @Request() req
    ): Promise<any> {
        return this.weather_service.getTourWeatherById(id);
    }

    @Get('tours/detail/:id/related')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getTourRelatedById(
        @Param('id') id: IdMongodb,
        @Query() query: RelatedDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
        @Request() req
    ): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.mainService.getTourRelatedById(id, query, {
            curency,
            user
        });
    }

    @Get('tours/detail/:id/calendar')
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async getTourCalendarById(
        @Param('id') id: IdMongodb,
        @Request() req
    ): Promise<any> {
        return this.mainService.getTourCalendarById(id, {});
    }

    @Get('tours/:id')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getTourByTravelType(
        @Param('id') id: IdMongodb,
        @Query() query: SearchDto,
        @Request() req,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.mainService.getTourByTravelTour(id, query, {
            curency,
            user
        });
    }

    @Get('app-config')
    async getAppConfig(): Promise<any> {
        return this.mainService.getAppConfig();
    }

    @Post('order')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async createOrder(
        @Body() body: AppCreateOrderDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
        @Request() req): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.mainService.createOrder(body, user, {
            curency
        });
    }

    @Get('order/ipn')
    async getOrderIPN(
        @Query() update: any,
    ): Promise<any> {
        console.log('ipn', update);
        return this.order_service.updateIPNOrder(update);
    }

    @Get('order/:id')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getOrder(
        @Param('id') id: IdMongodb,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
        @Request() req,
    ): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.mainService.getOrder(id, user, {
            curency: curency
        });
    }

    @Get('order/:code/thank')
    async getOrderThanks(
        @Param('code') code: string,
        @Request() req,
        @Query() update: any,
    ): Promise<any> {
        const { user } = req
        console.log('update', update);
        return this.order_service.updateThankOrder(code, update, user, {
        });
    }

    @Get('order')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getAllOrder(
        @Param('id') id: IdMongodb,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
        @Request() req,
    ): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.mainService.getAllOrder(user, {
            curency: curency
        });
    }

    @Get('bookmark')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getBookmark(
        @Query() query: BookmarkPaginateDto,
        @Request() req,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.bookmark_service.serviceGetBookmark(query, user, {
            curency
        });
    }

    @Delete('bookmark/:id')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async deleteBookmark(
        @Param('id') id: IdMongodb,
        @Request() req,
    ): Promise<any> {
        const { user } = req
        return this.bookmark_service.serviceDelteBookmark(id, user);
    }

    @Post('bookmark/:id')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async postBookmark(
        @Param('id') id: IdMongodb,
        @Request() req,
    ): Promise<any> {
        const { user } = req
        return this.bookmark_service.serviceAddBookmark(id, user);
    }
}
