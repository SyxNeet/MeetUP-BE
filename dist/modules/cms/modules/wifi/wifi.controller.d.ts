import { Wifi } from '@modules/shared/entities/wifi.entity';
import { CreateWifiDto } from './dto/create-wifi.dto';
import { SearchWifiDto } from './dto/req.wifi.dto';
import { UpdateWifiDto } from './dto/update-wifi.dto';
import { WifiService } from './wifi.service';
export declare class WifiController {
    private readonly mainService;
    constructor(mainService: WifiService);
    create(body: CreateWifiDto, req: any): Promise<Wifi>;
    findAll(query: SearchWifiDto, req: any): Promise<import("../../../shared/types/common.type").FindAllResponse<Wifi>>;
    findOne(id: string): Promise<Wifi>;
    update(id: string, updateTopicDto: UpdateWifiDto): Promise<Wifi>;
    remove(id: string): Promise<boolean>;
}
