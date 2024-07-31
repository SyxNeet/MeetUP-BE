import { CaslModule } from '@Acl/casl.module';
import { database_config } from '@configs/configuration.config';
import { TravelTypeModule } from '@modules/travel-type/travel-type.module';
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import * as Joi from 'joi';
import { AcceptLanguageResolver, HeaderResolver, I18nModule, QueryResolver } from 'nestjs-i18n';
import * as path from 'path';
import { AuthModule } from './modules/auth/auth.module';
import { TourTypeModule } from './modules/tour-type/tours-type.module';
import { ToursModule } from './modules/tours/tours.module';
import { UserRolesModule } from './modules/user-roles/user-roles.module';
import { UsersModule } from './modules/users/users.module';
import { APP_GUARD } from '@nestjs/core';
import { I18nGuard } from '@modules/auth/guards/i18n.guard';
import { I18nMiddleware } from './middlewares/i18n.middleware';
import { TourScheduleModule } from '@modules/tour-schedule/tour-schedule.module';
import { TourPriceModule } from '@modules/tour-prices/tour-price.module';
import { TourHiglightModule } from '@modules/tour-higlights/tour-highlight.module';
import { VendorModule } from '@modules/vendor/vendor.module';
import { LangModule } from '@modules/langs/lang.module';
import { GoogleMapModule } from '@modules/google-map/google-map.module';
import { BullModule } from '@nestjs/bullmq';
import { FileModule } from '@modules/files/files.module';
import { AppClientModule } from '@modules/app/app.module';
import { TourReviewModule } from '@modules/tour-reviews/tours-review.module';
import { TourWeatherModule } from '@modules/weathers/weather.module';
import { CacheModule } from '@nestjs/cache-manager';
import { redisStore } from 'cache-manager-redis-yet';
import { TourCalendarModule } from '@modules/tour-calendar/tour-calendar.module';
import { CurencyModule } from '@modules/curency/curency.module';
import { FirebaseTokenModule } from '@modules/firebase/firebase.module';
import { OrderModule } from '@modules/orders/order.module';
import { TourServiceModule } from '@modules/tour-service/tour-service.module';
import { BookmarkModule } from '@modules/bookmark/bookmark.module';
import { LocationModule } from '@modules/locations/location.module';
import { SpecialModule } from '@modules/specials/special.module';
import { AppLocationModule } from '@modules/app/modules/locations/location.module';
import { CMSModule } from '@modules/cms/cms.module';
import { TripadvisorModule } from '@modules/tripadvisor/tripadvisor.module';
import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { RabbitMqModule } from '@modules/rabbitmq/rabbitmq.module';
import { NewModule } from '@modules/news/new.module';
import { CategoryModule } from '@modules/categories/category.module';
import { NoticationTemplateModule } from '@modules/notication-template/notication-template.module';
import { NoticationModule } from '@modules/notication/notication.module';
import { WebClientModule } from '@modules/website/web.module';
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
      }),
      validationOptions: {
        abortEarly: false,
      },
      load: [database_config],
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
        }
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
          password: configService.get<string>('REDIS_PASSWORD')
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

    // Modules
    CaslModule,
    AuthModule,
    UsersModule,
    UserRolesModule,

    AppClientModule,
    WebClientModule,
    // Tour
    ToursModule,
    TourTypeModule,
    TourReviewModule,
    TourWeatherModule,
    TourServiceModule,
    TourCalendarModule,
    TravelTypeModule,
    // Vendor
    VendorModule,
    LangModule,
    GoogleMapModule,
    FileModule,
    CurencyModule,
    FirebaseTokenModule,
    OrderModule,
    BookmarkModule,
    LocationModule,
    SpecialModule,
    NewModule,
    CMSModule,
    CategoryModule,
    NoticationTemplateModule,
    NoticationModule,
    // Kafka
    // KafkaModule,
    TripadvisorModule,
    RabbitMqModule,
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
    consumer.apply(I18nMiddleware).exclude(
      'app/order/(.*)/thank',
      'app/order/ipn',
    ).forRoutes('*');
  }
}