import { AppService } from './app.service';
import { SearchDto } from './dto/search.dto';
export declare class AppController {
    private readonly mainService;
    constructor(mainService: AppService);
    homeTour(body: SearchDto, req: any): Promise<any>;
}
