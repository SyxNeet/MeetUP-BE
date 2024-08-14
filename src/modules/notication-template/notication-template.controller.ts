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
import { NoticationTemplateService } from './notication-template.service';
import { CreateNoticationTemplateDto } from './dto/create-notication-template.dto';
import { NoticationTemplate } from '../shared/entities/notication-template.entity';
import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { CMSGetNoticationTemplateDto } from './dto/req.notication-template.dto';
import { UpdateNoticationTemplateDto } from './dto/update-notication-template.dto';

const className = 'notication-template';
@Controller(className)
@ApiTags(className)
export class NoticationTemplateController {
	constructor(private readonly mainService: NoticationTemplateService) { }
	@Post()
	@ApiBearerAuth()
	@UseGuards(JwtAccessTokenGuard)
	async create(@Body() body: CreateNoticationTemplateDto, @Request() req): Promise<NoticationTemplate> {
		const { user } = req
		return this.mainService.createModify(body, user);
	}

	@Get()
	@Public()
	findAll(
		@Query() query: CMSGetNoticationTemplateDto, @Request() req
	) {
		const { user } = req
		return this.mainService.getAll(query, user);
	}

	@Get('send/:id')
	sendNoti(@Param('id') id: string) {
		return this.mainService.sendNoti(id);
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.mainService.findOne(id);
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateTopicDto: UpdateNoticationTemplateDto) {
		return this.mainService.update(id, updateTopicDto as any);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.mainService.remove(id);
	}
}
