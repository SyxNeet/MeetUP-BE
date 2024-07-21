import { AmqpConnection } from "@golevelup/nestjs-rabbitmq";
export declare class RabbitMqService {
    private readonly amqpConnection;
    constructor(amqpConnection: AmqpConnection);
    addQueueExchanges(exchange: string, topic: string, data: any): Promise<boolean>;
}
