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
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Public } from 'src/decorators/auth.decorator';
import { NoticationService } from './notication.service';
import { CreateNoticationDto } from './dto/create-notication.dto';
import { Notication } from '../shared/entities/notication.entity';
import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { CMSGetNoticationDto } from './dto/req.notication.dto';
import { UpdateNoticationDto } from './dto/update-notication.dto';

const className = 'notication';
@Controller(className)
@ApiTags(className)
export class NoticationController {
	constructor(private readonly mainService: NoticationService) { }
	@Post()
	@ApiBearerAuth()
	@UseGuards(JwtAccessTokenGuard)
	async create(@Body() body: CreateNoticationDto, @Request() req): Promise<Notication> {
		const { user } = req
		return this.mainService.createModify(body, user);
	}

	@Get()
	@Public()
	findAll(
		@Query() query: CMSGetNoticationDto, @Request() req
	) {
		const { user } = req
		return this.mainService.getAll(query, user);
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.mainService.findOne(id);
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateTopicDto: UpdateNoticationDto) {
		return this.mainService.update(id, updateTopicDto as any);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.mainService.remove(id);
	}
}
