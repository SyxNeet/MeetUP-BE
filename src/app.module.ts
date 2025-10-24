import * as Joi from 'joi';
import {
  database_config,
  rabbitmq_config,
} from '@configs/configuration.config';
import { AppClientModule } from '@modules/app/app.module';
import { CMSModule } from '@modules/cms/cms.module';
import { RabbitMqModule } from '@modules/rabbitmq/rabbitmq.module';
import { CacheModule } from '@nestjs/cache-manager';
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { redisStore } from 'cache-manager-redis-yet';
import {
  AcceptLanguageResolver,
  HeaderResolver,
  I18nModule,
  QueryResolver,
} from 'nestjs-i18n';
import * as path from 'path';
import { I18nMiddleware } from './middlewares/i18n.middleware';
import { EmailModule } from '@modules/email/email.module';
import { SettingModule } from '@modules/setting/setting.module';

@Module({
  imports: [
    // ThrottlerModule.forRoot({
    //   ttl: 60,
    //   limit: 1000,
    // }),
    // DatabaseModule,
    // BullModule.forRootAsync({
    // 	inject: [ConfigService],
    // 	useFactory: async (configService: ConfigService) => ({
    // 		connection: {
    // 			host: configService.get('REDIS_HOST'),
    // 			port: configService.get('REDIS_PORT'),
    // 		},
    // 	}),
    // }),
    ConfigModule.forRoot({
      validationSchema: Joi.object({
        NODE_ENV: Joi.string()
          .valid('development', 'production', 'test', 'provision')
          .default('development'),
        PORT: Joi.number().port().required(),
        DATABASE_PORT: Joi.number().port().required(),
        DATABASE_USERNAME: Joi.string().min(4).required(),
        DATABASE_PASSWORD: Joi.string().min(4).required(),
        DATABASE_HOST: Joi.string().required(),
        DATABASE_URI: Joi.string().required(),
        RABBITMQ_HOST: Joi.string().required(),
        RABBITMQ_PORT: Joi.number().port().required(),
        RABBITMQ_USERNAME: Joi.string().required(),
        RABBITMQ_PASSWORD: Joi.string().required(),
        RABBITMQ_VHOST: Joi.string().default('/'),
      }),
      validationOptions: {
        abortEarly: false,
      },
      load: [database_config, rabbitmq_config],
      isGlobal: true,
      cache: false, // true
      expandVariables: true,
      envFilePath: process.env.NODE_ENV === 'development' ? '.env.dev' : '.env',
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('DATABASE_URI'),
        dbName: configService.get<string>('DATABASE_NAME'),
        connectionFactory: (connection) => {
          connection.plugin(
            require('mongoose-autopopulate'),
            require('mongoose-cast-aggregation'),
          );
          return connection;
        },
      }),
      inject: [ConfigService],
    }),
    CacheModule.registerAsync({
      isGlobal: true,
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        store: await redisStore({
          socket: {
            host: configService.get<string>('REDIS_HOST'),
            port: configService.get<number>('REDIS_PORT'),
            // host: process.env.REDIS_HOST,
            // port: +(process.env.REDIS_PORT),
          },
          password:
            process.env.NODE_ENV === 'development' &&
            configService.get<string>('REDIS_PASSWORD') != ''
              ? configService.get<string>('REDIS_PASSWORD')
              : undefined,
        }),
      }),
      inject: [ConfigService],
    }),
    I18nModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        fallbackLanguage: configService.getOrThrow('FALLBACK_LANGUAGE'),
        loaderOptions: {
          path: path.join(__dirname, '/i18n/'),
          watch: true,
        },
      }),
      resolvers: [
        { use: QueryResolver, options: ['lang'] },
        new HeaderResolver(['x-lang']),
        AcceptLanguageResolver,
      ],
      inject: [ConfigService],
    }),
    AppClientModule,
    CMSModule,
    // Kafka
    // KafkaModule,
    RabbitMqModule,
    EmailModule,
    SettingModule,
  ],
  controllers: [],
  providers: [
    // {
    //   provide: APP_GUARD,
    //   useClass: I18nGuard,
    // },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(I18nMiddleware)
      .exclude('app/order/(.*)/thank', 'app/order/ipn')
      .forRoutes('*');
  }
}
