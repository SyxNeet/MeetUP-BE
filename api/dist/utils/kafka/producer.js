"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KafkajsProducer = void 0;
const common_1 = require("@nestjs/common");
const kafkajs_1 = require("kafkajs");
class KafkajsProducer {
    constructor(topic, broker) {
        this.topic = topic;
        this.kafka = new kafkajs_1.Kafka({
            brokers: [broker],
        });
        this.producer = this.kafka.producer();
        this.logger = new common_1.Logger(topic);
    }
    async produce(message) {
        await this.producer.send({ topic: this.topic, messages: [message] });
    }
    async connect() {
        try {
            await this.producer.connect();
            this.logger.log('KafkaProducer connected.');
        }
        catch (err) {
            this.logger.error('Failed to connect to Kafka.', err);
            await this.connect();
        }
    }
    async disconnect() {
        await this.producer.disconnect();
    }
}
exports.KafkajsProducer = KafkajsProducer;
//# sourceMappingURL=producer.js.map