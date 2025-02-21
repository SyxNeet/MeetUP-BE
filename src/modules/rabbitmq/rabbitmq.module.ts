import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RabbitMqService } from './rabbitmq.service';
@Module({
    imports: [
        ConfigModule,
        RabbitMQModule.forRootAsync(RabbitMQModule, {
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => ({
                exchanges: [
                    {
                        name: 'tour',
                        type: 'fanout',
                    },
                    {
                        name: 'order',
                        type: 'fanout',
                    },
                    {
                        name: 'notication',
                        type: 'fanout',
                    },
                ],
                uri: configService.get<string>('RABBIT_MQ'),
                timeout: 10000,
                channels: {
                    // ['subscribe-refreshToken-' + process.env.IDSAN]: {
                    //   prefetchCount: 180,
                    //   default: true,
                    // },
                },
            }),
            inject: [ConfigService],
        }),
    ],
    controllers: [

    ],
    providers: [
        RabbitMqService
    ],
    exports: [
        RabbitMqService
    ]
})
export class RabbitMqModule { }