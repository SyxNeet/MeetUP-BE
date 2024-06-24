/// <reference types="multer" />
import { LocationService } from './location.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';
import { Location } from '../shared/entities/location.entity';
export declare class LocationController {
    private readonly mainService;
    constructor(mainService: LocationService);
    create(images: Express.Multer.File, createTopicDto: CreateLocationDto): Promise<Location>;
    findAll(): Promise<import("../shared/types/common.type").FindAllResponse<Location>>;
    findOne(id: string): Promise<Location>;
    update(id: string, updateTopicDto: UpdateLocationDto): Promise<Location>;
    remove(id: string): Promise<boolean>;
}
