import { AppSpecialService } from './special.service';
import { RelatedDto } from '@modules/app/dto/search.dto';
import { IdMongodb } from '@modules/shared/types/common.type';
export declare class AppSpecialController {
    private readonly mainService;
    constructor(mainService: AppSpecialService);
    getSpecial(id: IdMongodb, req: any, query: RelatedDto): Promise<any>;
}
