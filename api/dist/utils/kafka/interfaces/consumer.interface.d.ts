import { ConsumerConfig, ConsumerSubscribeTopics, KafkaMessage } from 'kafkajs';
export interface ConsumerInterface {
    connect: () => Promise<void>;
    disconnect: () => Promise<void>;
    consume: (message: any) => Promise<void>;
}
export interface KafkajsConsumerOptions {
    topic: ConsumerSubscribeTopics;
    config: ConsumerConfig;
    onMessage: (message: KafkaMessage) => Promise<void>;
}
