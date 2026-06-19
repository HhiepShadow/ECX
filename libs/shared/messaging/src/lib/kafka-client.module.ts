import { DynamicModule, Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { KafkaProducerService } from './kafka-producer.service';

@Module({})
export class KafkaClientModule {
  static register(clientId: string, groupId: string): DynamicModule {
    return {
      module: KafkaClientModule,
      imports: [
        ClientsModule.register([
          {
            name: 'KAFKA_CLIENT',
            transport: Transport.KAFKA,
            options: {
              client: {
                clientId,
                brokers: (process.env['KAFKA_BROKERS'] || '').split(','),
              },
              consumer: {
                groupId,
              },
            },
          },
        ]),
      ],
      providers: [KafkaProducerService],
      exports: [KafkaProducerService],
    };
  }
}
