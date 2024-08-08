import { AmqpConnection } from "@golevelup/nestjs-rabbitmq";
import { Injectable } from '@nestjs/common';

@Injectable()
export class RabbitMqService {
    constructor(
        private readonly amqpConnection: AmqpConnection,
    ) {
    }

    async addQueueExchanges(exchange: string, topic: string, data: any) {
        return await this.amqpConnection.publish(exchange,
            topic,
            data,
        );
    }
}