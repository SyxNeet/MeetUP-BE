import { AppAbility } from '@Acl/casl-ability.factory';
import {
  CheckPolicies,
  PoliciesGuard,
} from '@modules/auth/guards/Policies.guard';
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
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAccessTokenGuard } from '../auth/guards/jwt-access-token.guard';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { ListOrderDto } from './dto/list-order.dto';
import { Order } from '@modules/shared/entities/order.entity';

const className = 'order';
@ApiTags(className)
@Controller(className)
export class OrderController {
  constructor(private readonly mainService: OrderService) {}

  @Get()
  // @ApiBearerAuth()
  // @UseGuards(JwtAuthGuard)
  async findAll(
    @Param('idTour') idTour: IdMongodb,
    @Query() query: ListOrderDto,
  ): Promise<any> {
    return this.mainService.findAllOrder(query);
  }

  @Get(':id')
  // @ApiBearerAuth()
  // @UseGuards(JwtAccessTokenGuard)
  async GetById(@Param('id') id: IdMongodb): Promise<any> {
    return this.mainService.findOne(id);
  }

  @Post()
  @ApiBearerAuth()
  @UseGuards(JwtAccessTokenGuard)
  async create(
    @Param('idTour') idTour: IdMongodb,
    @Body() body: CreateOrderDto,
    @Request() req,
  ): Promise<Order> {
    return this.mainService.createBy(idTour, body, req.user);
  }

  @Patch(':id')
  @ApiBearerAuth()
  @UseGuards(PoliciesGuard)
  @CheckPolicies((ability: AppAbility) => ability.can(Action.Update, Order))
  @UseGuards(JwtAccessTokenGuard)
  async update(
    @Param('id') id: string,
    @Body() body: UpdateOrderDto,
    @Request() req,
  ) {
    return this.mainService.update_by(
      id,
      {
        ...body,
      },
      req.user,
    );
  }

  @Delete(':id')
  @ApiBearerAuth()
  @UseGuards(PoliciesGuard)
  @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, Order))
  @UseGuards(JwtAccessTokenGuard)
  async delete(@Param('id') id: string, @Request() req) {
    return this.mainService.delete(id, req.user);
  }

  @Delete('permanently/:id')
  @ApiBearerAuth()
  @UseGuards(PoliciesGuard)
  @CheckPolicies((ability: AppAbility) => ability.can(Action.Delete, Order))
  @UseGuards(JwtAccessTokenGuard)
  async permanentlyDelete(@Param('id') id: string, @Request() req) {
    return this.mainService.permanentlyDelete(id, req.user);
  }
}
