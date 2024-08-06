import { EmailTemplateService } from './email-template.service';
import { CreateEmailTemplateDto } from './dto/create-email-template.dto';
import { CMSGetEmailTemplateDto } from './dto/req.email-template.dto';
import { UpdateEmailTemplateDto } from './dto/update-email-template.dto';
import { EmailTemplate } from '@modules/shared/entities/email-template.entity';
export declare class EmailTemplateController {
    private readonly mainService;
    constructor(mainService: EmailTemplateService);
    create(body: CreateEmailTemplateDto, req: any): Promise<EmailTemplate>;
    findAll(query: CMSGetEmailTemplateDto, req: any): Promise<{
        count: number;
        items: any[];
    }>;
    findOne(id: string): Promise<any>;
    update(id: string, updateTopicDto: UpdateEmailTemplateDto): Promise<any>;
    remove(id: string): Promise<boolean>;
}
