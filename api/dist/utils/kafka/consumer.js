"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.KafkajsConsumer = void 0;
const common_1 = require("@nestjs/common");
const kafkajs_1 = require("kafkajs");
const async_retry_1 = __importDefault(require("async-retry"));
class KafkajsConsumer {
    constructor(topic, config, broker) {
        this.topic = topic;
        this.kafka = new kafkajs_1.Kafka({ brokers: [broker] });
        this.consumer = this.kafka.consumer(config);
        this.logger = new common_1.Logger(`${topic.topics}-${config.groupId}`);
    }
    async consume(onMessage) {
        await this.consumer.subscribe(this.topic);
        await this.consumer.run({
            eachMessage: async ({ message, partition }) => {
                this.logger.debug(`Processing message partition: ${partition}`);
                try {
                    await (0, async_retry_1.default)(async () => onMessage(message), {
                        retries: 3,
                        onRetry: (error, attempt) => this.logger.error(`Error consuming message, executing retry ${attempt}/3...`, error),
                    });
                }
                catch (err) {
                    this.logger.error('Error consuming message. Adding to dead letter queue...', err);
                }
            },
        });
    }
    async connect() {
        try {
            await this.consumer.connect();
            this.logger.log('KafkaConsumer connected.');
        }
        catch (err) {
            this.logger.error('Failed to connect to Kafka.', err);
            await this.connect();
        }
    }
    async disconnect() {
        await this.consumer.disconnect();
    }
}
exports.KafkajsConsumer = KafkajsConsumer;
//# sourceMappingURL=consumer.js.map