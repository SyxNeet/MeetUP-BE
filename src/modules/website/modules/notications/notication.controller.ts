import {
    Body,
    Controller,
    Get,
    Post,
    Query,
    Request,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AppNoticationService } from './notication.service';
import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { AppCreateTokenNoticationDto, AppGetNoticationDto, AppReadNoticationDto } from './dto/req.notication.dto';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppNoticationController {
    constructor(
        private readonly mainService: AppNoticationService,
    ) { }

    @Post('notication/add')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async addTokenNotication(
        @Body() body: AppCreateTokenNoticationDto,
        @Request() req
    ): Promise<any> {
        const { user } = req
        const { token } = body
        return this.mainService.addTokenNotication(token, user);
    }

    @Post('notication/read')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async readNotication(
        @Body() body: AppReadNoticationDto,
        @Request() req
    ): Promise<any> {
        const { user } = req
        return this.mainService.readNotication(body, user);
    }

    @Get('notication')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getNotication(
        @Query() query: AppGetNoticationDto,
        @Request() req
    ): Promise<any> {
        const { user } = req
        return this.mainService.getNotication(query, user);
    }


}
