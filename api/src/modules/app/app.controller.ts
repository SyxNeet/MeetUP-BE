import {
    Body,
    Controller,
    Get,
    Post,
    Query,
    Request
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import { SearchDto } from './dto/search.dto';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppController {
    constructor(private readonly mainService: AppService) { }

    @Get('home-tour')
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async homeTour(
        @Query() query: SearchDto, @Request() req
    ): Promise<any> {
        return this.mainService.getHomeTour(query);
    }
}
