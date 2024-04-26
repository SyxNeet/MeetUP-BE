import { ConsumerConfig, ConsumerSubscribeTopics, KafkaMessage } from 'kafkajs';
import { ConsumerInterface } from './interfaces';
export declare class KafkajsConsumer implements ConsumerInterface {
    private readonly topic;
    private readonly kafka;
    private readonly consumer;
    private readonly logger;
    constructor(topic: ConsumerSubscribeTopics, config: ConsumerConfig, broker: string);
    consume(onMessage: (message: KafkaMessage) => Promise<void>): Promise<void>;
    connect(): Promise<void>;
    disconnect(): Promise<void>;
}
