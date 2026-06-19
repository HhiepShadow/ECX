/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap() {
  const logger = new Logger(AppModule.name);
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.KAFKA,
      options: {
        client: {
          clientId: 'product-service',
          brokers: (process.env.KAFKA_BROKERS || 'localhost:9092').split(','),
        },
      },
    },
  );
  await app.listen();
  logger.log('Product service is listening via Kafka');
}

bootstrap();
