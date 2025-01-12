import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
    Query,
    Request,
    UseFilters,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { USER_ROLE } from '../user-roles/entities/user-role.entity';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JwtAccessTokenGuard } from '../auth/guards/jwt-access-token.guard';
import { Roles } from 'src/decorators/roles.decorator';
import { HttpExceptionFilter } from 'src/utils/exception/http-exception.filter';
import { AllExceptionsFilter } from 'src/utils/exception/AllExceptionsFilter';
import { CheckPolicies, PoliciesGuard } from '@modules/auth/guards/policies.guard';
import { AppAbility } from '@Acl/casl-ability.factory';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { ToursReviewService } from './tours-review.service';
import { TourReview } from './entities/tour.review.entity';
import { CreateTourReviewDto } from './dto/create-tour-review.dto';

const className = 'tour-review';
@ApiTags(className)
@Controller(className)
export class ToursReviewController {
    constructor(
        private readonly mainService: ToursReviewService,
    ) { }
    @Get()
    // @ApiBearerAuth()
    // @UseGuards(JwtAccessTokenGuard)
    async findAll(
        @Query('offset', ParseIntPipe) offset: number,
        @Query('limit', ParseIntPipe) limit: number,
        @Query() query: any, @Request() req
    ): Promise<any> {
        return this.mainService.findAll({}, null, {
            skip: offset,
            limit: limit
        });
    }

    @Get(':id')
    // @ApiBearerAuth()
    // @UseGuards(JwtAccessTokenGuard)
    async GetById(
        @Param('id') id: IdMongodb
    ): Promise<any> {
        return this.mainService.findOne(id);
    }


    @Post()
    @ApiBearerAuth()
    // @Roles(className + '_create')
    // @UseGuards(JwtAccessTokenGuard, RolesGuard)
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Create, TourReview))
    @UseGuards(JwtAccessTokenGuard)
    // @UseFilters(new AllExceptionsFilter())
    async create(@Body() body: CreateTourReviewDto, @Request() req): Promise<TourReview> {
        return this.mainService.createAuth({
            ...body, ...{
                author: req.user.id
            }
        }, req.user);
    }

    @Patch(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Update, TourReview))
    @UseGuards(JwtAccessTokenGuard)
    async update(@Param('id') id: string, @Body() body: CreateTourReviewDto, @Request() req) {
        return this.mainService.update_by(id, {
            ...body
        }, req.user);
    }

    @Delete(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, TourReview))
    @UseGuards(JwtAccessTokenGuard)
    async delete(@Param('id') id: string, @Request() req) {
        return this.mainService.delete(id, req.user);
    }

    @Delete('permanently/:id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, TourReview))
    @UseGuards(JwtAccessTokenGuard)
    async permanentlyDelete(@Param('id') id: string, @Request() req) {
        return this.mainService.permanentlyDelete(id, req.user);
    }
}
