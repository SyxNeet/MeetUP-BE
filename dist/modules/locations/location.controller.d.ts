import { LocationService } from './location.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { Location } from '../shared/entities/location.entity';
import { CMSGetLocationDto } from './dto/req.location.dto';
export declare class LocationController {
    private readonly mainService;
    constructor(mainService: LocationService);
    create(body: CreateLocationDto, req: any): Promise<Location>;
    findAll(query: CMSGetLocationDto, req: any): Promise<{
        count: number;
        items: any[];
    }>;
    findOne(id: string): Promise<any>;
    update(id: string, updateTopicDto: UpdateLocationDto): Promise<any>;
    remove(id: string): Promise<boolean>;
}
