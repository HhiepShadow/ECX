import { Module } from '@nestjs/common';
import { KafkaClientModule } from './kafka-client.module';

@Module({
  controllers: [],
  providers: [],
  exports: [],
  imports: [KafkaClientModule],
})
export class MessagingModule {}
