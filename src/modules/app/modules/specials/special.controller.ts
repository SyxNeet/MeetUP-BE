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
import { AppSpecialService } from './special.service';
import { RelatedDto } from '@modules/app/dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppSpecialController {
    constructor(
        private readonly mainService: AppSpecialService,
    ) { }

    @Get('location/:id/special')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getSpecial(
        @Param('id') id: IdMongodb,
        @Request() req,
        @Query() query: RelatedDto,
    ): Promise<any> {
        const { user } = req
        return this.mainService.serviceGetSpecialByLocation(id, query, user);
    }
}
