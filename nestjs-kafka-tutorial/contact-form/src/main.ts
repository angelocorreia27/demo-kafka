import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useStaticAssets(join(__dirname, 'static'));

  const port = process.env.PORT || 3003;
  await app.listen(port);
  console.log(`Contact Form service listening on port ${port}`);
}
bootstrap();