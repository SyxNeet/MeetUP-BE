import { NoticationTemplateService } from './notication-template.service';
import { CreateNoticationTemplateDto } from './dto/create-notication-template.dto';
import { NoticationTemplate } from '../shared/entities/notication-template.entity';
import { CMSGetNoticationTemplateDto } from './dto/req.notication-template.dto';
import { UpdateNoticationTemplateDto } from './dto/update-notication-template.dto';
export declare class NoticationTemplateController {
    private readonly mainService;
    constructor(mainService: NoticationTemplateService);
    create(body: CreateNoticationTemplateDto, req: any): Promise<NoticationTemplate>;
    findAll(query: CMSGetNoticationTemplateDto, req: any): Promise<{
        count: number;
        items: any[];
    }>;
    sendNoti(id: string): Promise<boolean>;
    findOne(id: string): Promise<any>;
    update(id: string, updateTopicDto: UpdateNoticationTemplateDto): Promise<any>;
    remove(id: string): Promise<boolean>;
}
