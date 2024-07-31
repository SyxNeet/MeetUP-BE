"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const casl_module_1 = require("./casl/casl.module");
const configuration_config_1 = require("./configs/configuration.config");
const travel_type_module_1 = require("./modules/travel-type/travel-type.module");
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mongoose_1 = require("@nestjs/mongoose");
const Joi = require("joi");
const nestjs_i18n_1 = require("nestjs-i18n");
const path = require("path");
const auth_module_1 = require("./modules/auth/auth.module");
const tours_type_module_1 = require("./modules/tour-type/tours-type.module");
const tours_module_1 = require("./modules/tours/tours.module");
const user_roles_module_1 = require("./modules/user-roles/user-roles.module");
const users_module_1 = require("./modules/users/users.module");
const i18n_middleware_1 = require("./middlewares/i18n.middleware");
const vendor_module_1 = require("./modules/vendor/vendor.module");
const lang_module_1 = require("./modules/langs/lang.module");
const google_map_module_1 = require("./modules/google-map/google-map.module");
const files_module_1 = require("./modules/files/files.module");
const app_module_1 = require("./modules/app/app.module");
const tours_review_module_1 = require("./modules/tour-reviews/tours-review.module");
const weather_module_1 = require("./modules/weathers/weather.module");
const cache_manager_1 = require("@nestjs/cache-manager");
const cache_manager_redis_yet_1 = require("cache-manager-redis-yet");
const tour_calendar_module_1 = require("./modules/tour-calendar/tour-calendar.module");
const curency_module_1 = require("./modules/curency/curency.module");
const firebase_module_1 = require("./modules/firebase/firebase.module");
const order_module_1 = require("./modules/orders/order.module");
const tour_service_module_1 = require("./modules/tour-service/tour-service.module");
const bookmark_module_1 = require("./modules/bookmark/bookmark.module");
const location_module_1 = require("./modules/locations/location.module");
const special_module_1 = require("./modules/specials/special.module");
const cms_module_1 = require("./modules/cms/cms.module");
const tripadvisor_module_1 = require("./modules/tripadvisor/tripadvisor.module");
const rabbitmq_module_1 = require("./modules/rabbitmq/rabbitmq.module");
const new_module_1 = require("./modules/news/new.module");
const category_module_1 = require("./modules/categories/category.module");
const notication_template_module_1 = require("./modules/notication-template/notication-template.module");
const notication_module_1 = require("./modules/notication/notication.module");
const web_module_1 = require("./modules/website/web.module");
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
                        password: configService.get('REDIS_PASSWORD')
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
            casl_module_1.CaslModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            user_roles_module_1.UserRolesModule,
            app_module_1.AppClientModule,
            web_module_1.WebClientModule,
            tours_module_1.ToursModule,
            tours_type_module_1.TourTypeModule,
            tours_review_module_1.TourReviewModule,
            weather_module_1.TourWeatherModule,
            tour_service_module_1.TourServiceModule,
            tour_calendar_module_1.TourCalendarModule,
            travel_type_module_1.TravelTypeModule,
            vendor_module_1.VendorModule,
            lang_module_1.LangModule,
            google_map_module_1.GoogleMapModule,
            files_module_1.FileModule,
            curency_module_1.CurencyModule,
            firebase_module_1.FirebaseTokenModule,
            order_module_1.OrderModule,
            bookmark_module_1.BookmarkModule,
            location_module_1.LocationModule,
            special_module_1.SpecialModule,
            new_module_1.NewModule,
            cms_module_1.CMSModule,
            category_module_1.CategoryModule,
            notication_template_module_1.NoticationTemplateModule,
            notication_module_1.NoticationModule,
            tripadvisor_module_1.TripadvisorModule,
            rabbitmq_module_1.RabbitMqModule,
        ],
        controllers: [],
        providers: [],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map