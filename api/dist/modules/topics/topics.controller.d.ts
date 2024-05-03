/// <reference types="multer" />
import { TopicsService } from './topics.service';
import { CreateTopicDto } from './dto/create-topic.dto';
import { UpdateTopicDto } from './dto/update-topic.dto';
import { Topic } from './entities/topic.entity';
export declare class TopicsController {
    private readonly topicsService;
    constructor(topicsService: TopicsService);
    create(images: Express.Multer.File, createTopicDto: CreateTopicDto): Promise<Topic>;
    findAll(): Promise<import("../shared/types/common.type").FindAllResponse<Topic>>;
    findOne(id: string): Promise<Topic>;
    update(id: string, updateTopicDto: UpdateTopicDto): Promise<Topic>;
    remove(id: string): Promise<boolean>;
}
