import { AppNoticationService } from './notication.service';
import { AppCreateTokenNoticationDto, AppGetNoticationDto, AppReadNoticationDto } from './dto/req.notication.dto';
export declare class AppNoticationController {
    private readonly mainService;
    constructor(mainService: AppNoticationService);
    addTokenNotication(body: AppCreateTokenNoticationDto, req: any): Promise<any>;
    readNotication(body: AppReadNoticationDto, req: any): Promise<any>;
    getNotication(query: AppGetNoticationDto, req: any): Promise<any>;
}
