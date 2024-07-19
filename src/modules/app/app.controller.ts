import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { BookmarkService } from '@modules/bookmark/bookmark.service';
import { RequestHeader } from '@modules/shared/decorators/request-header.decorator';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import {
    Controller,
    Delete,
    Get,
    Param,
    Post,
    Query,
    Request,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import { BookmarkPaginateDto } from './dto/search.dto';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppController {
    constructor(
        private readonly mainService: AppService,
        private readonly bookmark_service: BookmarkService,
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

    @Get('app-config')
    async getAppConfig(): Promise<any> {
        return this.mainService.getAppConfig();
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
