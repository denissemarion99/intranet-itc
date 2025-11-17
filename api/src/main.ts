import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: ["http://localhost:3030"],
    credentials: true,
  });

  await app.listen(3000, '0.0.0.0'); // 👈 PUERTO CORRECTO
}

bootstrap();
