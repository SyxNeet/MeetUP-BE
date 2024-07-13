import {
    Controller,
    Delete,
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
}
