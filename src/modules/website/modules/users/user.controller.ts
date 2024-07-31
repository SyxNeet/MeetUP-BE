import {
    Controller,
    Delete,
    Get,
    Post,
    Request,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AppUserService } from './user.service';
import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppUserController {
    constructor(
        private readonly mainService: AppUserService,
    ) { }

    @Delete('user/delete')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getTourReviewByIdOverview(
        @Request() req
    ): Promise<any> {
        const { user } = req
        return this.mainService.deleteAccount(user);
    }

    @Get('user/pay')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async getOrderPay(
        @Request() req,
    ): Promise<any> {
        const { user } = req
        return this.mainService.getPay(user);
    }
}
