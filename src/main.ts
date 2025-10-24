import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { HttpAdapterHost, NestFactory, Reflector } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { version } from './configs/app.routes';
import { AllExceptionsFilter } from './utils/exception/AllExceptionsFilter';
import { I18nValidationExceptionFilter, I18nValidationPipe } from 'nestjs-i18n';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
// Import firebase-admin
import * as admin from 'firebase-admin';
import { firebase_config } from '@configs/configuration.config';
import { json, urlencoded } from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    cors: true,
  });
  app.enableCors({
    origin: [
      'http://localhost:3000',
      'http://localhost:8081',
      'http://localhost:8082',
      'https://meetup-backend-7.vercel.app',
      'https://partner.meetuptravel.com',
      'https://admin.meetuptravel.com',
      'https://meetup.travel',
      'https://xx-gamma.vercel.app',
      'https://meetup-cms.vercel.app',
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  });
  app.useStaticAssets(join(__dirname, '..', 'public'), {
    prefix: '/public/',
  });
  // const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter({
  // }));
  // app.useStaticAssets({
  //   root: join(__dirname, '..', 'public'),
  //   prefix: '/public/'
  // });
  app.setGlobalPrefix(`api/${version}`);
  // app.use(json({ limit: '5000mb' }));
  // app.use(urlencoded({ extended: true, limit: '5000mb' }));

  app.useBodyParser('json', { limit: '5000mb' }); // Thay '10mb' bằng giới hạn bạn mong muốn
  app.useBodyParser('urlencoded', { limit: '5000mb', extended: true });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true
    }),
    new I18nValidationPipe()
  );
  // app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  app.useGlobalFilters(
    new AllExceptionsFilter(),
    new I18nValidationExceptionFilter({
      detailedErrors: false,
    }),
  );

  const adminConfig: admin.ServiceAccount = {
    "projectId": firebase_config.project_id,
    "privateKey": firebase_config.private_key,
    "clientEmail": firebase_config.client_email,
  };

  admin.initializeApp({
    credential: admin.credential.cert(firebase_config as any),
    // databaseURL: "https://xxxxx.firebaseio.com",
  });

  const config = new DocumentBuilder()
    .setTitle('Sotu')
    .setDescription('Dự án đang phát triển')
    .addBearerAuth()
    .setVersion('1.0.0')
    // .addTag('payo','Dự án đang phát triển')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);
  const PORT = process.env.PORT || 5000;
  await app.listen(PORT);
  console.log(
    `Application is running on: ${await app.getUrl()}/${version}/api`,
  );
}
bootstrap();
