import { AppAbility } from '@Acl/casl-ability.factory';
import { CheckPolicies, PoliciesGuard } from '@modules/auth/guards/Policies.guard';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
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
import { JwtAccessTokenGuard } from '../auth/guards/jwt-access-token.guard';
import { CurencyService } from './curency.service';
import { CreateCurencyDto } from './dto/create-curency.dto';
import { UpdateCurencyDto } from './dto/update-curency.dto';
import { Curency } from './entities/curency.entity';

const className = 'curency';
@ApiTags(className)
@Controller(className)
export class CurencyController {
    constructor(private readonly mainService: CurencyService) { }

    @Get()
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async findAll(
        @Param('idTour') idTour: IdMongodb,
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
    @UseGuards(JwtAccessTokenGuard)
    async create(
        @Param('idTour') idTour: IdMongodb,
        @Body() body: CreateCurencyDto,
        @Request() req): Promise<Curency> {
        return this.mainService.createBy(idTour, body, req.user);
    }

    @Patch(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Update, Curency))
    @UseGuards(JwtAccessTokenGuard)
    async update(@Param('id') id: string, @Body() body: UpdateCurencyDto, @Request() req) {
        return this.mainService.update_by(id, {
            ...body
        }, req.user);
    }

    @Delete(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, Curency))
    @UseGuards(JwtAccessTokenGuard)
    async delete(@Param('id') id: string, @Request() req) {
        return this.mainService.delete(id, req.user);
    }

    @Delete('permanently/:id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, Curency))
    @UseGuards(JwtAccessTokenGuard)
    async permanentlyDelete(@Param('id') id: string, @Request() req) {
        return this.mainService.permanentlyDelete(id, req.user);
    }
}
