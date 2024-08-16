import { SettingService } from './setting.service';
import { UpdateSettingDto } from './dto/update-setting.dto';
export declare class SettingController {
    private readonly mainService;
    constructor(mainService: SettingService);
    findOne(id: string): Promise<any>;
    update(id: string, updateTopicDto: UpdateSettingDto): Promise<any>;
    remove(id: string): Promise<boolean>;
}
