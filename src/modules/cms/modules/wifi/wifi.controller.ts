import { JwtAccessTokenGuard } from '@modules/auth/guards/jwt-access-token.guard';
import { Wifi } from '@modules/shared/entities/wifi.entity';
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
import { CreateWifiDto } from './dto/create-wifi.dto';
import { SearchWifiDto } from './dto/req.wifi.dto';
import { UpdateWifiDto } from './dto/update-wifi.dto';
import { WifiService } from './wifi.service';

const className = 'wifi';
@Controller(className)
@ApiTags(className)
export class WifiController {
	constructor(private readonly mainService: WifiService) { }

	@Post()
	@ApiBearerAuth()
	@UseGuards(JwtAccessTokenGuard)
	async create(@Body() body: CreateWifiDto, @Request() req): Promise<Wifi> {
		const { user } = req
		return this.mainService.createModify(body, user);
	}

	@Get()
	@ApiBearerAuth()
	@UseGuards(JwtAccessTokenGuard)
	findAll(
		@Query() query: SearchWifiDto, @Request() req
	) {
		const { user } = req
		return this.mainService.getAll(query, user);
	}

	@Get(':id')
	findOne(@Param('id') id: string) {
		return this.mainService.findOne(id);
	}

	@Patch(':id')
	update(@Param('id') id: string, @Body() updateTopicDto: UpdateWifiDto) {
		return this.mainService.update(id, updateTopicDto as any);
	}

	@Delete(':id')
	remove(@Param('id') id: string) {
		return this.mainService.remove(id);
	}
}
