import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { SearchGiftFilterDto } from './dto/req.filter';
import { AppGiftService } from './gift.service';
export declare class AppGiftController {
    private readonly mainService;
    constructor(mainService: AppGiftService);
    getGiftDetail(req: any, query: SearchGiftFilterDto, headers: CustomeHeaderDTO): Promise<any>;
}
