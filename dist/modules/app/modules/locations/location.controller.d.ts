import { AppLocationService } from './location.service';
import { RelatedDto } from '@modules/app/dto/search.dto';
export declare class AppLocationController {
    private readonly mainService;
    constructor(mainService: AppLocationService);
    getLocation(req: any, query: RelatedDto): Promise<any>;
}
