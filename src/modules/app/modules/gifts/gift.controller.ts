import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import {
    Controller,
    Get,
    Param,
    Query,
    Request,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
// import { AppSpecialService } from './special.service';
import { RequestHeader } from '@modules/shared/decorators/request-header.decorator';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { SearchGiftFilterDto } from './dto/req.filter';
import { AppGiftService } from './gift.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { RelatedDto } from '@modules/app/dto/search.dto';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppGiftController {
    constructor(
        private readonly mainService: AppGiftService,
    ) { }

    @Get('gift')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getGiftDetail(
        @Request() req,
        @Query() query: SearchGiftFilterDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.mainService.getGiftFilter( query, {
            user,
            curency
        });
    }

    @Get('gift/:id/tour')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getTourByGift(
        @Param('id') id: IdMongodb,
        @Request() req,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
        @Query() query: RelatedDto,
    ): Promise<any> {
        const { user } = req
        const { curency } = headers
        return this.mainService.serviceGetTourByGift(id, query, {
            curency,
            user
        });
    }
}
