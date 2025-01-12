"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
const path_1 = require("path");
const app_routes_1 = require("./configs/app.routes");
const AllExceptionsFilter_1 = require("./utils/exception/AllExceptionsFilter");
const nestjs_i18n_1 = require("nestjs-i18n");
const admin = require("firebase-admin");
const configuration_config_1 = require("./configs/configuration.config");
const body_parser_1 = require("body-parser");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        cors: true,
    });
    app.enableCors({
        origin: [
            'http://localhost:3000',
            'http://localhost:8081',
            'https://meetup-backend-7.vercel.app',
            'https://partner.meetuptravel.com',
            'https://admin.meetuptravel.com',
            'https://meetup.travel',
            'https://xx-gamma.vercel.app'
        ],
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
        credentials: true,
    });
    app.useStaticAssets((0, path_1.join)(__dirname, '..', 'public'), {
        prefix: '/public/',
    });
    app.setGlobalPrefix(`api/${app_routes_1.version}`);
    app.use((0, body_parser_1.json)({ limit: '5000mb' }));
    app.use((0, body_parser_1.urlencoded)({ extended: true, limit: '5000mb' }));
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true
    }), new nestjs_i18n_1.I18nValidationPipe());
    app.useGlobalFilters(new AllExceptionsFilter_1.AllExceptionsFilter(), new nestjs_i18n_1.I18nValidationExceptionFilter({
        detailedErrors: false,
    }));
    const adminConfig = {
        "projectId": configuration_config_1.firebase_config.project_id,
        "privateKey": configuration_config_1.firebase_config.private_key,
        "clientEmail": configuration_config_1.firebase_config.client_email,
    };
    admin.initializeApp({
        credential: admin.credential.cert(configuration_config_1.firebase_config),
    });
    const config = new swagger_1.DocumentBuilder()
        .setTitle('Sotu')
        .setDescription('Dự án đang phát triển')
        .addBearerAuth()
        .setVersion('1.0.0')
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, config);
    swagger_1.SwaggerModule.setup('docs', app, document);
    const PORT = process.env.PORT || 5000;
    await app.listen(PORT);
    console.log(`Application is running on: ${await app.getUrl()}/${app_routes_1.version}/api`);
}
bootstrap();
//# sourceMappingURL=main.js.map