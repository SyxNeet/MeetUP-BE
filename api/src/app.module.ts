import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import * as Joi from 'joi';
import { AuthModule } from './modules/auth/auth.module';
import { TourTypeModule } from './modules/tour-type/tours-type.module';
import { ToursModule } from './modules/tours/tours.module';
import { UserRolesModule } from './modules/user-roles/user-roles.module';
import { UsersModule } from './modules/users/users.module';
import { database_config } from '@configs/configuration.config';
import { CaslModule } from '@Acl/casl.module';

@Module({
  imports: [
    // ThrottlerModule.forRoot({
    //   ttl: 60,
    //   limit: 1000,
    // }),
    // DatabaseModule,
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
      cache: true,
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
    
    // Modules
    CaslModule,
    AuthModule,
    UsersModule,
    UserRolesModule,
    ToursModule,
    TourTypeModule
    // Kafka
    // KafkaModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
