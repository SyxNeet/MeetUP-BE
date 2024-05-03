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

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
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
