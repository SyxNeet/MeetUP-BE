import {
    Controller
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AppDefaultService } from './default.service';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class AppDefaultController {
    constructor(
        private readonly mainService: AppDefaultService,
    ) { }

}
