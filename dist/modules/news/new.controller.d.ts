import { New } from '../shared/entities/new.entity';
import { CreateNewDto } from './dto/create-new.dto';
import { CMSGetNewDto } from './dto/req.new.dto';
import { UpdateNewDto } from './dto/update-new.dto';
import { NewService } from './new.service';
export declare class NewController {
    private readonly mainService;
    constructor(mainService: NewService);
    create(body: CreateNewDto, req: any): Promise<New>;
    findAll(query: CMSGetNewDto, req: any): Promise<{
        count: number;
        items: any[];
    }>;
    findOne(id: string): Promise<any>;
    update(id: string, updateTopicDto: UpdateNewDto): Promise<any>;
    remove(id: string): Promise<boolean>;
}
