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
import { EmailTemplateService } from './email-template.service';
import { CreateEmailTemplateDto } from './dto/create-email-template.dto';
import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { CMSGetEmailTemplateDto } from './dto/req.email-template.dto';
import { UpdateEmailTemplateDto } from './dto/update-email-template.dto';
import { EmailTemplate } from '@modules/shared/entities/email-template.entity';

const className = 'email-template';
@Controller(className)
@ApiTags(className)
export class EmailTemplateController {
	constructor(private readonly mainService: EmailTemplateService) { }
	@Post()
	@ApiBearerAuth()
	@UseGuards(JwtAccessTokenGuard)
	async create(@Body() body: CreateEmailTemplateDto, @Request() req): Promise<EmailTemplate> {
		const { user } = req
		return this.mainService.createModify(body, user);
	}

	@Get()
	@Public()
	findAll(
		@Query() query: CMSGetEmailTemplateDto, @Request() req
	) {
		const { user } = req
		return this.mainService.getAll(query, user);
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.mainService.findOne(id);
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateTopicDto: UpdateEmailTemplateDto) {
		return this.mainService.update(id, updateTopicDto as any);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.mainService.remove(id);
	}
}
