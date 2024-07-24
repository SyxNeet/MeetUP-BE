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
	UploadedFiles,
	UseGuards,
	UseInterceptors
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from 'src/decorators/auth.decorator';
import MongooseClassSerializerInterceptor from 'src/interceptors/mongoose-class-serializer.interceptor';
import { GiftService } from './gift.service';
import { CreateGiftDto } from './dto/create-gift.dto';
import { UpdateGiftDto } from './dto/update-gift.dto';
import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { CMSGetGiftDto } from './dto/req.gift.dto';
import { Gift } from '@modules/shared/entities/gift.entity';

const className = 'gift';
@Controller(className)
@ApiTags(className)
// @UseGuards(JwtAccessTokenGuard)
// @UseInterceptors(MongooseClassSerializerInterceptor(Gift))
export class GiftController {
	constructor(private readonly mainService: GiftService) { }

	// @Post()
	// @ApiOperation({
	// 	summary: 'Admin create topic',
	// })
	// @ApiConsumes('multipart/form-data')
	// @ApiBody({
	// 	schema: {
	// 		type: 'object',
	// 		properties: {
	// 			name: {
	// 				type: 'string',
	// 				default: 'Learn Kitchen Vocabulary',
	// 			},
	// 			description: { type: 'string', default: 'Some description' },
	// 			images: {
	// 				type: 'array',
	// 				items: {
	// 					type: 'string',
	// 					format: 'binary',
	// 				},
	// 			},
	// 		},
	// 		required: ['name', 'images'],
	// 	},
	// })
	// @UseInterceptors(FilesInterceptor('images'))
	// create(
	// 	@UploadedFiles() images: Express.Multer.File,
	// 	@Body() createTopicDto: CreateGiftDto,
	// ) {
	// 	console.log(images);
	// 	return this.mainService.create(createTopicDto);
	// }

	@Post()
	@ApiBearerAuth()
	@UseGuards(JwtAccessTokenGuard)
	async create(@Body() body: CreateGiftDto, @Request() req): Promise<Gift> {
		const { user } = req
		return this.mainService.createModify(body, user);
	}

	@Get()
	@ApiBearerAuth()
	@UseGuards(JwtAccessTokenGuard)
	findAll(
		@Query() query: CMSGetGiftDto, @Request() req
	) {
		const { user } = req
		return this.mainService.getAll(query, user);
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.mainService.findOne(id);
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateTopicDto: UpdateGiftDto) {
		return this.mainService.update(id, updateTopicDto as any);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.mainService.remove(id);
	}
}
