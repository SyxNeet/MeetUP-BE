import { Model } from 'mongoose';
import { TopicDocument } from '@modules/topics/entities/topic.entity';
import { TopicsRepositoryInterface } from '@modules/topics/interfaces/topics.interface';
import { BaseRepositoryAbstract } from './base.abstract.repository';
export declare class TopicsRepository extends BaseRepositoryAbstract<TopicDocument> implements TopicsRepositoryInterface {
    private readonly topic_model;
    constructor(topic_model: Model<TopicDocument>);
}
