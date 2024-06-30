import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import {
    Controller,
    Get,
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

    // @Get('gift/:id')
    // @ApiBearerAuth()
    // @UseGuards(JwtAccessTokenGuard)
    // async getGiftDetail(
    //     @Param('id') id: IdMongodb,
    //     @Request() req,
    //     @Query() query: RelatedDto,
    // ): Promise<any> {
    //     const { user } = req
    //     return this.mainService.serviceGetSpecialByLocation(id, query, user);
    // }
}
