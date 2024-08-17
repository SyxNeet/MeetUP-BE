"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const Joi = require("joi");
const configuration_config_1 = require("./configs/configuration.config");
const app_module_1 = require("./modules/app/app.module");
const cms_module_1 = require("./modules/cms/cms.module");
const rabbitmq_module_1 = require("./modules/rabbitmq/rabbitmq.module");
const cache_manager_1 = require("@nestjs/cache-manager");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const cache_manager_redis_yet_1 = require("cache-manager-redis-yet");
const nestjs_i18n_1 = require("nestjs-i18n");
const path = require("path");
const i18n_middleware_1 = require("./middlewares/i18n.middleware");
const email_module_1 = require("./modules/email/email.module");
const setting_module_1 = require("./modules/setting/setting.module");
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(i18n_middleware_1.I18nMiddleware).exclude('app/order/(.*)/thank', 'app/order/ipn').forRoutes('*');
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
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
                load: [configuration_config_1.database_config],
                isGlobal: true,
                cache: false,
                expandVariables: true,
                envFilePath: process.env.NODE_ENV === 'development' ? '.env.dev' : '.env',
            }),
            mongoose_1.MongooseModule.forRootAsync({
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => ({
                    uri: configService.get('DATABASE_URI'),
                    dbName: configService.get('DATABASE_NAME'),
                    connectionFactory: (connection) => {
                        connection.plugin(require('mongoose-autopopulate'), require('mongoose-cast-aggregation'));
                        return connection;
                    }
                }),
                inject: [config_1.ConfigService],
            }),
            cache_manager_1.CacheModule.registerAsync({
                isGlobal: true,
                imports: [config_1.ConfigModule],
                useFactory: async (configService) => ({
                    store: await (0, cache_manager_redis_yet_1.redisStore)({
                        socket: {
                            host: configService.get('REDIS_HOST'),
                            port: configService.get('REDIS_PORT'),
                        },
                        password: process.env.NODE_ENV === 'development' && configService.get('REDIS_PASSWORD') != "" ? configService.get('REDIS_PASSWORD') : undefined
                    }),
                }),
                inject: [config_1.ConfigService],
            }),
            nestjs_i18n_1.I18nModule.forRootAsync({
                useFactory: (configService) => ({
                    fallbackLanguage: configService.getOrThrow('FALLBACK_LANGUAGE'),
                    loaderOptions: {
                        path: path.join(__dirname, '/i18n/'),
                        watch: true,
                    },
                }),
                resolvers: [
                    { use: nestjs_i18n_1.QueryResolver, options: ['lang'] },
                    new nestjs_i18n_1.HeaderResolver(['x-lang']),
                    nestjs_i18n_1.AcceptLanguageResolver,
                ],
                inject: [config_1.ConfigService],
            }),
            app_module_1.AppClientModule,
            cms_module_1.CMSModule,
            rabbitmq_module_1.RabbitMqModule,
            email_module_1.EmailModule,
            setting_module_1.SettingModule,
        ],
        controllers: [],
        providers: [],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map