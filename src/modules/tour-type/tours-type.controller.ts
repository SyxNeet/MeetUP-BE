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
import { ToursTypeService } from './tours-type.service';
import { CreateTourTypeDto } from './dto/create-tour-type.dto';
import { TourType } from './entities/tour.type.entity';
import { USER_ROLE } from '../user-roles/entities/user-role.entity';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JwtAccessTokenGuard } from '../auth/guards/jwt-access-token.guard';
import { Roles } from 'src/decorators/roles.decorator';
import { HttpExceptionFilter } from 'src/utils/exception/http-exception.filter';
import { AllExceptionsFilter } from 'src/utils/exception/AllExceptionsFilter';
import { CheckPolicies, PoliciesGuard } from '@modules/auth/guards/Policies.guard';
import { AppAbility } from '@Acl/casl-ability.factory';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { skip } from 'node:test';
import { TourStyleFilterDto } from './dto/req.fillter.dto';

const className = 'tour-type';
@ApiTags(className)
@Controller(className)
export class ToursTypeController {
    constructor(
        private readonly mainService: ToursTypeService,
    ) { }
    @Get()
    // @ApiBearerAuth()
    // @UseGuards(JwtAccessTokenGuard)
    async findAll(
        @Query() query: TourStyleFilterDto, @Request() req
    ): Promise<any> {
        const { page, limit,...filter } = query;
        let options: any = {
            skip: page > 0 ? (page - 1) * limit : 0,
            limit: limit,
        }
        return this.mainService.findAll(filter, null, options);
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
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Create, TourType))
    @UseGuards(JwtAccessTokenGuard)
    // @UseFilters(new AllExceptionsFilter())
    async create(@Body() body: CreateTourTypeDto, @Request() req): Promise<TourType> {
        return this.mainService.create({
            ...body, ...{
                author: req.user.id
            }
        });
    }


    @Patch(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Update, TourType))
    @UseGuards(JwtAccessTokenGuard)
    async update(@Param('id') id: string, @Body() body: CreateTourTypeDto, @Request() req) {
        return this.mainService.update_by(id, {
            ...body
        }, req.user);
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
