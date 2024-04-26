import {
    Body,
    Controller,
    Get,
    Param,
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
import { Action } from 'src/types/common.type';

const className = 'tour-type';
@ApiTags(className)
@Controller(className)
export class ToursTypeController {
    constructor(
        private readonly mainService: ToursTypeService,
    ) { }
    @Get()
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async findAll(@Query() query: any, @Request() req): Promise<any> {
        return this.mainService.findAll(query, req.user);
    }


    @Post()
    @ApiBearerAuth()
    // @Roles(className + '_create')
    // @UseGuards(JwtAccessTokenGuard, RolesGuard)
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Read, TourType))
    @UseGuards(JwtAccessTokenGuard)
    // @UseFilters(new AllExceptionsFilter())
    async create(@Body() body: CreateTourTypeDto, @Request() req): Promise<TourType> {
        return this.mainService.create({
            ...body, ...{
                author: req.user.id
            }
        });
    }


    @Post(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Update, TourType))
    @UseGuards(JwtAccessTokenGuard)
    async update(@Param('id') id: string, @Body() body: CreateTourTypeDto, @Request() req) {
        return this.mainService.update_by(id, {
            ...body
        }, req.user);
        
        return true;
    }
}
