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
import { LangService } from './lang.service';
import { CreateLangDto } from './dto/create-lang.dto';
import { JwtAccessTokenGuard } from '../auth/guards/jwt-access-token.guard';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { AppAbility } from '@Acl/casl-ability.factory';
import { CheckPolicies, PoliciesGuard } from '@modules/auth/guards/Policies.guard';
import { UpdateLangDto } from './dto/update-lang.dto';
import { Lang } from './entities/lang.entity';

const className = 'langs';
@ApiTags(className)
@Controller(className)
export class LangController {
    constructor(private readonly mainService: LangService) { }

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
        @Body() body: CreateLangDto,
        @Request() req): Promise<Lang> {
        return this.mainService.createBy(idTour, body, req.user);
    }

    @Patch(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Update, Lang))
    @UseGuards(JwtAccessTokenGuard)
    async update(@Param('id') id: string, @Body() body: UpdateLangDto, @Request() req) {
        return this.mainService.update_by(id, {
            ...body
        }, req.user);
    }

    @Delete(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, Lang))
    @UseGuards(JwtAccessTokenGuard)
    async delete(@Param('id') id: string, @Request() req) {
        return this.mainService.delete(id, req.user);
    }

    @Delete('permanently/:id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, Lang))
    @UseGuards(JwtAccessTokenGuard)
    async permanentlyDelete(@Param('id') id: string, @Request() req) {
        return this.mainService.permanentlyDelete(id, req.user);
    }
}
