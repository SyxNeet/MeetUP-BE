import {
    Body,
    ClassSerializerInterceptor,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
    Query,
    Request,
    UseGuards,
    UseInterceptors
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ToursService } from './tours.service';
import { Tour } from './entities/tour.entity';
import { CreateTourDto } from './dto/create-tour.dto';
import { JwtAccessTokenGuard } from '../auth/guards/jwt-access-token.guard';
import { Action, IdMongodb } from '@modules/shared/types/common.type';
import { AppAbility } from '@Acl/casl-ability.factory';
import { CheckPolicies, PoliciesGuard } from '@modules/auth/guards/Policies.guard';
import { TourType } from '@modules/tour-type/entities/tour.type.entity';
import { UpdateTourDto } from './dto/update-tour.dto';
import MongooseClassSerializerInterceptor from 'src/interceptors/mongoose-class-serializer.interceptor';

@ApiTags('Tours')
@Controller('tours')
// @UseInterceptors(MongooseClassSerializerInterceptor(Tour))
// @UseInterceptors(ClassSerializerInterceptor)
export class ToursController {
    constructor(private readonly mainService: ToursService) { }

    @Get()
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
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
    @UseGuards(JwtAccessTokenGuard)
    async create(@Body() body: CreateTourDto, @Request() req): Promise<Tour> {
        return this.mainService.create(body);
    }

    @Patch(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Update, TourType))
    @UseGuards(JwtAccessTokenGuard)
    async update(@Param('id') id: string, @Body() body: UpdateTourDto, @Request() req) {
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
