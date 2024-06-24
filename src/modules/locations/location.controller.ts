import {
	Body,
	Controller,
	Delete,
	Get,
	Param,
	Patch,
	Post,
	UploadedFiles,
	UseInterceptors
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from 'src/decorators/auth.decorator';
import MongooseClassSerializerInterceptor from 'src/interceptors/mongoose-class-serializer.interceptor';
import { LocationService } from './location.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { Location } from '../shared/entities/location.entity';

const className = 'location';
@Controller(className)
@ApiTags(className)
// @UseGuards(JwtAccessTokenGuard)
@UseInterceptors(MongooseClassSerializerInterceptor(Location))
export class LocationController {
	constructor(private readonly mainService: LocationService) { }

	@Post()
	@ApiOperation({
		summary: 'Admin create topic',
	})
	@ApiConsumes('multipart/form-data')
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				name: {
					type: 'string',
					default: 'Learn Kitchen Vocabulary',
				},
				description: { type: 'string', default: 'Some description' },
				images: {
					type: 'array',
					items: {
						type: 'string',
						format: 'binary',
					},
				},
			},
			required: ['name', 'images'],
		},
	})
	@UseInterceptors(FilesInterceptor('images'))
	create(
		@UploadedFiles() images: Express.Multer.File,
		@Body() createTopicDto: CreateLocationDto,
	) {
		console.log(images);
		return this.mainService.create(createTopicDto);
	}

	@Get()
	@Public()
	findAll() {
		return this.mainService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.mainService.findOne(id);
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateTopicDto: UpdateLocationDto) {
		return this.mainService.update(id, updateTopicDto);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.mainService.remove(id);
	}
}
