import {
    Body,
    Controller,
    Get,
    Param,
    Post,
    Query,
    Request
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AppService } from './app.service';
import { SearchDto } from './dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppController {
    constructor(private readonly mainService: AppService) { }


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

    @Get('tours/detail/:id')
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async getTourById(
        @Param('id') id: IdMongodb,
        @Request() req
    ): Promise<any> {
        return this.mainService.getTourById(id);
    }

    @Get('tours/:id')
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async getTourByTravelType(
        @Param('id') id: IdMongodb,
        @Query() query: SearchDto,
        @Request() req
    ): Promise<any> {
        return this.mainService.getTourByTravelTour(id, query);
    }

}
