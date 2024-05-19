import { AppService } from './app.service';
import { SearchDto } from './dto/search.dto';
export declare class AppController {
    private readonly mainService;
    constructor(mainService: AppService);
    homeTour(query: SearchDto, req: any): Promise<any>;
}
