import { BaseServiceAbstract } from 'src/services/base/base.abstract.service';
import { Topic } from './entities/topic.entity';
import { TopicsRepositoryInterface } from './interfaces/topics.interface';
export declare class TopicsService extends BaseServiceAbstract<Topic> {
    private readonly topics_repository;
    constructor(topics_repository: TopicsRepositoryInterface);
}
