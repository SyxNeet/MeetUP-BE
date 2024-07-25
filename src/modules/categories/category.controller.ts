import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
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
	UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Public } from 'src/decorators/auth.decorator';
import { Category } from '../shared/entities/categories.entity';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { CMSGetCategoryDto } from './dto/req.category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

const className = 'category';
@Controller(className)
@ApiTags(className)
export class CategoryController {
	constructor(private readonly mainService: CategoryService) { }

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
	// 	@Body() createTopicDto: CreateCategoryDto,
	// ) {
	// 	console.log(images);
	// 	return this.mainService.create(createTopicDto);
	// }

	@Post()
	@ApiBearerAuth()
	@UseGuards(JwtAccessTokenGuard)
	async create(@Body() body: CreateCategoryDto, @Request() req): Promise<Category> {
		const { user } = req
		return this.mainService.createModify(body, user);
	}

	@Get()
	@Public()
	findAll(
		@Query() query: CMSGetCategoryDto, @Request() req
	) {
		const { user } = req
		return this.mainService.getAll(query, user);
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.mainService.findOne(id);
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateTopicDto: UpdateCategoryDto) {
		return this.mainService.update(id, updateTopicDto as any);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.mainService.remove(id);
	}
}
