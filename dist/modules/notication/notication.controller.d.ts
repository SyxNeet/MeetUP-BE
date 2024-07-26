import { NoticationService } from './notication.service';
import { CreateNoticationDto } from './dto/create-notication.dto';
import { Notication } from '../shared/entities/notication.entity';
import { CMSGetNoticationDto } from './dto/req.notication.dto';
import { UpdateNoticationDto } from './dto/update-notication.dto';
export declare class NoticationController {
    private readonly mainService;
    constructor(mainService: NoticationService);
    create(body: CreateNoticationDto, req: any): Promise<Notication>;
    findAll(query: CMSGetNoticationDto, req: any): Promise<{
        count: number;
        items: any[];
    }>;
    findOne(id: string): Promise<any>;
    update(id: string, updateTopicDto: UpdateNoticationDto): Promise<any>;
    remove(id: string): Promise<boolean>;
}
