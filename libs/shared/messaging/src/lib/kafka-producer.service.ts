import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class KafkaProducerService implements OnModuleInit {
  constructor(@Inject('KAFKA_CLIENT') private readonly client: ClientKafka) {}

  async onModuleInit() {
    await this.client.connect();
  }

  async emit(topic: string, payload: unknown): Promise<void> {
    await this.client.emit(topic, JSON.stringify(payload));
  }

  send<T>(pattern: string, payload: unknown) {
    return this.client.send<T>(pattern, JSON.stringify(payload));
  }
}
