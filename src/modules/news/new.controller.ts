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
import { New } from '../shared/entities/new.entity';
import { CreateNewDto } from './dto/create-new.dto';
import { CMSGetNewDto } from './dto/req.new.dto';
import { UpdateNewDto } from './dto/update-new.dto';
import { NewService } from './new.service';

const className = 'new';
@Controller(className)
@ApiTags(className)
export class NewController {
	constructor(private readonly mainService: NewService) { }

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
	// 	@Body() createTopicDto: CreateNewDto,
	// ) {
	// 	console.log(images);
	// 	return this.mainService.create(createTopicDto);
	// }

	@Post()
	@ApiBearerAuth()
	@UseGuards(JwtAccessTokenGuard)
	async create(@Body() body: CreateNewDto, @Request() req): Promise<New> {
		const { user } = req
		return this.mainService.createModify(body, user);
	}

	@Get()
	@Public()
	findAll(
		@Query() query: CMSGetNewDto, @Request() req
	) {
		const { user } = req
		return this.mainService.getAll(query, user);
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.mainService.findOne(id);
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateTopicDto: UpdateNewDto) {
		return this.mainService.update(id, updateTopicDto as any);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.mainService.remove(id);
	}
}
