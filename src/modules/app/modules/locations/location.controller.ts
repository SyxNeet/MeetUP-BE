import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { BookmarkService } from '@modules/bookmark/bookmark.service';
import { OrderService } from '@modules/orders/order.service';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import {
    Controller,
    Get,
    Post,
    Query,
    Request,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AppLocationService } from './location.service';
import { RelatedDto } from '@modules/app/dto/search.dto';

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
}
