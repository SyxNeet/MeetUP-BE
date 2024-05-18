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
import { CreateVendorDto } from './dto/create-tour-type.dto';
import { Vendor } from './entities/vendor.entity';
import { VendorService } from './vendor.service';
import { VendorListDto } from './dto/vendor-list.dto';

const className = 'vendor';
@ApiTags(className)
@Controller(className)
export class VendorController {
    constructor(
        private readonly mainService: VendorService,
    ) { }
    @Get()
    // @ApiBearerAuth()
    // @UseGuards(JwtAccessTokenGuard)
    async findAll(
        @Query() query: VendorListDto, @Request() req
    ): Promise<any> {
        const { page, limit, ...filter } = query
        let queryArr: any = {};
        if (filter?.name) {
            queryArr.name = {
                '$regex': filter?.name,
                '$options': 'i'
            }
        }
        return this.mainService.findAll(queryArr, null, {
            skip: parseInt(page) > 0 ? (parseInt(page) - 1) * parseInt(limit) : 0,
            limit: parseInt(limit)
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
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Create, Vendor))
    @UseGuards(JwtAccessTokenGuard)
    // @UseFilters(new AllExceptionsFilter())
    async create(@Body() body: CreateVendorDto, @Request() req): Promise<Vendor> {
        return this.mainService.create({
            ...body, ...{
                author: req.user.id
            }
        });
    }


    @Patch(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Update, Vendor))
    @UseGuards(JwtAccessTokenGuard)
    async update(@Param('id') id: string, @Body() body: CreateVendorDto, @Request() req) {
        return this.mainService.update_by(id, {
            ...body
        }, req.user);
    }

    @Delete(':id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, Vendor))
    @UseGuards(JwtAccessTokenGuard)
    async delete(@Param('id') id: string, @Request() req) {
        return this.mainService.delete(id, req.user);
    }

    @Delete('permanently/:id')
    @ApiBearerAuth()
    @UseGuards(PoliciesGuard)
    @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, Vendor))
    @UseGuards(JwtAccessTokenGuard)
    async permanentlyDelete(@Param('id') id: string, @Request() req) {
        return this.mainService.permanentlyDelete(id, req.user);
    }
}
