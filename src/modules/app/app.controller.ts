import {
    Body,
    Controller,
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
import { RelatedDto, ReviewOverviewDto, SearchDto } from './dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { AppCreateOrderDto } from './dto/app-create-order.dto';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { RequestHeaders } from 'src/decorators/request-headers.decorator';
import { RequestHeader } from '@modules/shared/decorators/request-header.decorator';
import { OrderService } from '@modules/orders/order.service';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppController {
    constructor(
        private readonly mainService: AppService,
        private readonly order_service: OrderService,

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
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async getTourById(
        @Param('id') id: IdMongodb,
        @Request() req,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { curency } = headers
        return this.mainService.getTourById(id, {
            curency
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
        return this.mainService.getTourWeatherById(id);
    }

    @Get('tours/detail/:id/related')
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async getTourRelatedById(
        @Param('id') id: IdMongodb,
        @Query() query: RelatedDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
        @Request() req
    ): Promise<any> {
        const { curency } = headers
        return this.mainService.getTourRelatedById(id, query, {
            curency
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
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async getTourByTravelType(
        @Param('id') id: IdMongodb,
        @Query() query: SearchDto,
        @Request() req,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { curency } = headers
        return this.mainService.getTourByTravelTour(id, query, {
            curency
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

    @Get('order/ipn')
    async getOrderIPN(
        @Query() update: any,
    ): Promise<any> {
        console.log('ipn', update);
        return this.order_service.updateIPNOrder(update);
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
}
