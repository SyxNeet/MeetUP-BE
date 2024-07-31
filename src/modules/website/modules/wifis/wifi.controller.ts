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
import { AppWifiService } from './wifi.service';
import { RelatedDto } from '@modules/app/dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { RequestHeader } from '@modules/shared/decorators/request-header.decorator';
import { GetTourGiftDto } from '../tours/dto/req.tourgift.dto';
import { ReqWifiDto } from './dto/req.wifi.dto';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppWifiController {
    constructor(
        private readonly mainService: AppWifiService,
    ) { }

    @Get('wifi')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getProviderCode(
        @Request() req,
        @Query() query: ReqWifiDto,
    ): Promise<any> {
        const { user } = req
        return this.mainService.getCode(query);
    }
}
