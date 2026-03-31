import { Module } from '@nestjs/common';
import { MqttReceiverController } from './mqtt-receiver.controller';

@Module({
  providers: [],
  controllers: [MqttReceiverController],
})
export class MqttReceiverModule {}
