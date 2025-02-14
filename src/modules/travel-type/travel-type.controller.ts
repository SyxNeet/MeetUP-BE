import { AppAbility } from '@Acl/casl-ability.factory';
import { CheckPolicies, PoliciesGuard } from '@modules/auth/guards/policies.guard';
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
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { JwtAccessTokenGuard } from '../auth/guards/jwt-access-token.guard';
import { CreateTravelTypeDto } from './dto/create-travel-type.dto';
import { TravelTypeService } from './travel-type.service';
import { TravelType } from './entities/travel.type.entity';
import { TravelStyleFilterDto } from './dto/req.fillter.dto';

const className = 'travel-type';
@ApiTags(className)
@Controller(className)
export class TravelTypeController {
    constructor(
        private readonly mainService: TravelTypeService,
    ) { }
    @Get()
    // @ApiBearerAuth()
    // @UseGuards(JwtAccessTokenGuard)
    async findAll(
        @Query() query: TravelStyleFilterDto, @Request() req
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
        @Param('id') id: string
    ): Promise<any> {
        return this.mainService.findOne(id);
    }

    @Post()
    @ApiBearerAuth()
    // @Roles(className + '_create')
    // @UseGuards(JwtAccessTokenGuard, RolesGuard)
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Create, TravelType))
    @UseGuards(JwtAccessTokenGuard)
    // @UseFilters(new AllExceptionsFilter())
    async create(@Body() body: CreateTravelTypeDto, @Request() req): Promise<TravelType> {
        return this.mainService.create({
            ...body, ...{
                author: req.user.id
            }
        });
    }


    @Patch(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Update, TravelType))
    @UseGuards(JwtAccessTokenGuard)
    async update(@Param('id') id: string, @Body() body: CreateTravelTypeDto, @Request() req) {
        return this.mainService.update_by(id, {
            ...body
        }, req.user);
    }

    @Delete(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, TravelType))
    @UseGuards(JwtAccessTokenGuard)
    async delete(@Param('id') id: string, @Request() req) {
        return this.mainService.delete(id, req.user);
    }

    @Delete('permanently/:id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, TravelType))
    @UseGuards(JwtAccessTokenGuard)
    async permanentlyDelete(@Param('id') id: string, @Request() req) {
        return this.mainService.permanentlyDelete(id, req.user);
    }
}
