import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { RolesGuard } from '@modules/auth/guards/roles.guard';
import { USER_ROLE } from '@modules/user-roles/entities/user-role.entity';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Request,
  SerializeOptions,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Roles } from 'src/decorators/roles.decorator';
import MongooseClassSerializerInterceptor from 'src/interceptors/mongoose-class-serializer.interceptor';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UsersService } from './users.service';
import { User } from '@modules/shared/entities/user.entity';
import { ReqUserDto, ReqUserListDto } from './dto/req.user.dto';

@Controller('users')
@ApiTags('users')
// @UseInterceptors(MongooseClassSerializerInterceptor(User))
export class UsersController {
  constructor(private readonly users_service: UsersService) { }

  @Post()
  @ApiOperation({
    summary: 'Admin create new user',
    description: `
* Only admin can use this API

* Admin create user and give some specific information`,
  })
  create(@Body() create_user_dto: CreateUserDto) {
    return this.users_service.create(create_user_dto);
  }

  @Get()
  // @Roles(USER_ROLE.USER)
  @UseGuards(RolesGuard)
  @UseGuards(JwtAccessTokenGuard)
  findAll(
    @Query() query: ReqUserDto, @Request() req
  ) {
    const { page, limit, ...filter } = query;
    return this.users_service.findAll(filter, null, {
      skip: page > 0 ? (page - 1) * limit : 0,
      limit: limit,
    });
  }

  @Get('list')
  @UseGuards(RolesGuard)
  @UseGuards(JwtAccessTokenGuard)
  findAllList(
    @Query() query: ReqUserListDto, @Request() req
  ) {
    return this.users_service.findAllUser(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.users_service.findOneById(id);
  }

  @Post('student-cards')
  @ApiOperation({
    summary: 'Admin create topic',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        student_card_front: {
          type: 'string',
          format: 'binary',
        },
        student_card_back: {
          type: 'string',
          format: 'binary',
        },
        live_photos: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
        },
      },
      required: ['student_card_front', 'student_card_back', 'live_photos'],
    },
  })
  @UseInterceptors(AnyFilesInterceptor())
  updateStudentCard(@UploadedFiles() files: Array<Express.Multer.File>) {
    return files.map((file) => file.originalname);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() update_user_dto: UpdateUserDto) {
    return this.users_service.update(id, update_user_dto as any);
  }

  @Delete(':id')
  @Roles(USER_ROLE.ADMIN)
  @UseGuards(RolesGuard)
  @UseGuards(JwtAccessTokenGuard)
  remove(@Param('id') id: string) {
    return this.users_service.remove(id);
  }
}
