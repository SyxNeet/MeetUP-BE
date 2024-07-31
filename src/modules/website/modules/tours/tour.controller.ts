import { RelatedDto, ReviewOverviewDto, SearchDto } from '@modules/app/dto/search.dto';
import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { RequestHeader } from '@modules/shared/decorators/request-header.decorator';
import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
import { ToursWeatherService } from '@modules/weathers/weather.service';
import {
    Controller,
    Get,
    Param,
    Query,
    Request,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { SearchAutoCompalteDto } from './dto/req.autocomplate.dto';
import { SearchFilterDto } from './dto/req.filter.dto';
import { GetTourGiftDto } from './dto/req.tourgift.dto';
import { WebTourService } from './tour.service';
import { TripadvisorService } from '@modules/tripadvisor/tripadvisor.service';

const className = 'web';
@ApiTags(className)
@Controller(className)
export class WebTourController {
    constructor(
        private readonly mainService: WebTourService,
        private readonly weather_service: ToursWeatherService,
        private readonly tripadvisor_service: TripadvisorService,
    ) { }


    @Get('tours/tour-setting-filter')
    async getTourSettingsFillter(
        @Request() req,
    ): Promise<any> {
        return this.mainService.getTourSettingsFillter()
    }

    @Get('tours/autocomplate')
    async getTourByAutocomplate(
        @Query() query: SearchAutoCompalteDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { curency } = headers
        return this.mainService.getTourAutoComplate(query, {
            curency
        });
    }

    @Get('tours/filter')
    async getTourFilter(
        @Query() query: SearchFilterDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { curency } = headers
        return this.mainService.getTourFilter(query, {
            curency
        });
    }

    @Get('tours/detail/:id')
    async getTourById(
        @Param('id') id: IdMongodb,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { curency } = headers
        return this.mainService.getTourById(id, {
            curency,
        });
    }

    @Get('tours/detail/:id/reviews')
    async getTourReviewByIdOverview(
        @Param('id') id: IdMongodb,
        @Query() query: ReviewOverviewDto,
    ): Promise<any> {
        const { limit = '5', page = '1' } = query
        return this.mainService.getTourReviewByIdOverview(id, { limit, skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0 });
    }

    @Get('tours/detail/:id/reviews-google')
    async getTourReviewByGoogle(
        @Param('id') id: IdMongodb,
        @Query() query: ReviewOverviewDto,
    ): Promise<any> {
        return this.mainService.getTourReviewByGoogle(id);
    }

    @Get('tours/detail/:id/reviews-tripadvisor')
    async getTourReviewByTripadvisor(
        @Param('id') id: IdMongodb,
        @Query() query: ReviewOverviewDto,
    ): Promise<any> {
        return this.tripadvisor_service.getReview(id);
    }

    @Get('tours/detail/:id/weather')
    async getTourWeatherById(
        @Param('id') id: IdMongodb,
    ): Promise<any> {
        return this.weather_service.getTourWeatherById(id);
    }

    @Get('tours/detail/:id/related')
    async getTourRelatedById(
        @Param('id') id: IdMongodb,
        @Query() query: RelatedDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { curency } = headers
        return this.mainService.getTourRelatedById(id, query, {
            curency,
        });
    }

    @Get('tours/detail/:id/calendar')
    async getTourCalendarById(
        @Param('id') id: IdMongodb,
    ): Promise<any> {
        return this.mainService.getTourCalendarById(id, {});
    }

    @Get('tours/detail/:id/gift')
    async getTourGiftById(
        @Param('id') id: IdMongodb,
        @Query() query: GetTourGiftDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { curency } = headers
        return this.mainService.getTourGiftById(id, query, {
            curency,
        });
    }

    @Get('tours/:id')
    async getTourByTravelType(
        @Param('id') id: IdMongodb,
        @Query() query: SearchDto,
        @RequestHeader(CustomeHeaderDTO) headers: CustomeHeaderDTO,
    ): Promise<any> {
        const { curency } = headers
        return this.mainService.getTourByTravelTour(id, query, {
            curency
        });
    }
}
