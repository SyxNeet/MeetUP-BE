import {
    Body,
    Controller,
    Get,
    Param,
    Patch,
    Post,
    Query,
    Request,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AppOrderService } from './order.service';
import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ReqOrderDto, ReqUpdateOrderDto } from './dto/req.order.dto';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { RequestHeader } from '@modules/shared/decorators/request-header.decorator';
import { OrderService } from '@modules/orders/order.service';
import { AppCreateOrderDto } from './dto/app-create-order.dto';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppOrderController {
    constructor(
        private readonly mainService: AppOrderService,
        private readonly order_service: OrderService,
    ) { }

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

    @Patch('order/:id')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async updateOrder(
        @Param('id') id: IdMongodb,
        @Body() body: ReqUpdateOrderDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
        @Request() req,
    ): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.mainService.updateOrder(id, body, {
            curency: curency,
            user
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
        @Query() query: ReqOrderDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
        @Request() req,
    ): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.mainService.getAllOrder(query, user, {
            curency: curency
        });
    }
}
