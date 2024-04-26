import {
    Controller,
    Get,
    Post,
    Query,
    Request,
    UseGuards
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ToursService } from './tours.service';
import { Tour } from './entities/tour.entity';
import { CreateTourDto } from './dto/create-tour.dto';
import { JwtAccessTokenGuard } from '../auth/guards/jwt-access-token.guard';

@ApiTags('Tours')
@Controller('tours')
export class ToursController {
    constructor(private readonly mainService: ToursService) { }

    @Get()
    // @ApiBearerAuth()
    // @UseGuards(JwtAuthGuard)
    async findAll(@Query() query: any, @Request() req): Promise<any> {
        return this.mainService.findAll(query, req.user);
    }


    @Post()
    @ApiBearerAuth()
    @UseGuards(JwtAccessTokenGuard)
    async create(@Query() body: CreateTourDto, @Request() req): Promise<Tour> {
        return this.mainService.create(body);
    }
}
