import { AppAbility } from '@Acl/casl-ability.factory';
import { CheckPolicies, PoliciesGuard } from '@modules/auth/guards/Policies.guard';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { TourType } from '@modules/tour-type/entities/tour.type.entity';
import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Put,
    Query,
    Request,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAccessTokenGuard } from '../auth/guards/jwt-access-token.guard';
import { CreateTourDto } from './dto/create-tour.dto';
import { UpdateTourDto } from './dto/update-tour.dto';
import { Tour } from '../shared/entities/tour.entity';
import { ToursService } from './tours.service';
import { TripadvisorService } from '@modules/tripadvisor/tripadvisor.service';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { ReqTourFilterDto } from './dto/req.tour-filter.dto';

@ApiTags('Tours')
@Controller('tours')
export class ToursController {
    constructor(

        private readonly mainService: ToursService,
    ) { }

    @Get()
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async findAll(
        @Query() query: ReqTourFilterDto,
        @Request() req
    ): Promise<any> {
        const { page, limit } = query;
        return this.mainService.findAll(query, null, {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
        });
    }

    @Get('slug/:slug')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async GetBySlug(
        @Param('slug') slug: string
    ): Promise<any> {
        return this.mainService.findOneBySlug(slug);
    }

    @Get(':id')
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async GetById(
        @Param('id') id: IdMongodb
    ): Promise<any> {
        return this.mainService.findOne(id);
    }


    @Post()
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async create(@Body() body: CreateTourDto, @Request() req): Promise<Tour> {
        const { user } = req
        return this.mainService.createModify(body, user);
    }

    @Patch(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Update, TourType))
    @UseGuards(JwtAccessTokenGuard)
    async update(@Param('id') id: string, @Body() body: CreateTourDto, @Request() req) {
        return this.mainService.update_by(id, {
            ...body
        }, req.user);
    }

    @Put(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Update, TourType))
    @UseGuards(JwtAccessTokenGuard)
    async activeTour(@Param('id') id: string, @Request() req) {
        return this.mainService.active(id, req.user);
    }

    @Delete(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, TourType))
    @UseGuards(JwtAccessTokenGuard)
    async delete(@Param('id') id: string, @Request() req) {
        return this.mainService.delete(id, req.user);
    }

    @Delete('permanently/:id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, TourType))
    @UseGuards(JwtAccessTokenGuard)
    async permanentlyDelete(@Param('id') id: string, @Request() req) {
        return this.mainService.permanentlyDelete(id, req.user);
    }
}
