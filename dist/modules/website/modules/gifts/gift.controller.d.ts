import { CustomeHeaderDTO } from '@modules/shared/dto/header-curency.dto';
import { SearchGiftFilterDto } from './dto/req.filter';
import { AppGiftService } from './gift.service';
import { IdMongodb } from '@modules/shared/types/common.type';
import { RelatedDto } from '@modules/app/dto/search.dto';
export declare class AppGiftController {
    private readonly mainService;
    constructor(mainService: AppGiftService);
    getGiftDetail(req: any, query: SearchGiftFilterDto, headers: CustomeHeaderDTO): Promise<any>;
    getTourByGift(id: IdMongodb, req: any, headers: CustomeHeaderDTO, query: RelatedDto): Promise<any>;
}
