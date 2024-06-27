/// <reference types="multer" />
import { SpecialService } from './special.service';
import { CreateSpecialDto } from './dto/create-special.dto';
import { UpdateSpecialDto } from './dto/update-special.dto';
import { Special } from '../shared/entities/special.entity';
export declare class SpecialController {
    private readonly mainService;
    constructor(mainService: SpecialService);
    create(images: Express.Multer.File, createTopicDto: CreateSpecialDto): Promise<Special>;
    findAll(): Promise<import("../shared/types/common.type").FindAllResponse<Special>>;
    findOne(id: string): Promise<Special>;
    update(id: string, updateTopicDto: UpdateSpecialDto): Promise<Special>;
    remove(id: string): Promise<boolean>;
}
