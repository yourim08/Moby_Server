import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,        // DTO x -> 필드 제거
    forbidNonWhitelisted: true, // DTO x -> 없는 필드가 있으면 에러
    transform: true,       
  }));

  await app.listen(3000);
}
bootstrap();
