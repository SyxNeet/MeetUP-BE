import { AmqpConnection } from "@golevelup/nestjs-rabbitmq";
import { BadRequestException, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { BaseServiceAbstract } from '@modules/shared/services/base.abstract.service';
import { CaslAbilityFactory } from '@Acl/casl-ability.factory';
import { Action, IdMongodb } from '@modules/shared/types/common.type';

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