import { AppWifiService } from './wifi.service';
import { ReqWifiDto } from './dto/req.wifi.dto';
export declare class AppWifiController {
    private readonly mainService;
    constructor(mainService: AppWifiService);
    getProviderCode(req: any, query: ReqWifiDto): Promise<any>;
}
