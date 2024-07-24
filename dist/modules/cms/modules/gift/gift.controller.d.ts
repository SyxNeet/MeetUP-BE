import { GiftService } from './gift.service';
import { CreateGiftDto } from './dto/create-gift.dto';
import { UpdateGiftDto } from './dto/update-gift.dto';
import { CMSGetGiftDto } from './dto/req.gift.dto';
import { Gift } from '@modules/shared/entities/gift.entity';
export declare class GiftController {
    private readonly mainService;
    constructor(mainService: GiftService);
    create(body: CreateGiftDto, req: any): Promise<Gift>;
    findAll(query: CMSGetGiftDto, req: any): Promise<{
        count: number;
        items: any[];
    }>;
    findOne(id: string): Promise<any>;
    update(id: string, updateTopicDto: UpdateGiftDto): Promise<any>;
    remove(id: string): Promise<boolean>;
}
