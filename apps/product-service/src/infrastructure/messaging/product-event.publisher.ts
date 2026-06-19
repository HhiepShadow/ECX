import { KafkaProducerService } from '@server/messaging';
import { Injectable } from '@nestjs/common';
import { DomainEvent } from '@server/kernel';

@Injectable()
export class ProductEventPublisher {
  constructor(private readonly producer: KafkaProducerService) {}

  async publishAll(events: DomainEvent[]): Promise<void> {
    for (const event of events) {
      await this.producer.emit(event.eventName, event);
    }
  }
}
