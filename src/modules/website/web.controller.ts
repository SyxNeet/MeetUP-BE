import { BookmarkService } from '@modules/bookmark/bookmark.service';
import {
    Controller
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { WebService } from './web.service';

const className = 'app';
@ApiTags(className)
@Controller(className)
export class WebController {
    constructor(
    ) { }


}
