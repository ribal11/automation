import { Module } from '@nestjs/common';
import { MqttLogicService } from './mqtt-logic.service';
import { DevicesModule } from '@modules/devices/devices.module';
import { EventEmitterModule } from '@nestjs/event-emitter';

@Module({
  providers: [MqttLogicService],
  imports: [DevicesModule, EventEmitterModule.forRoot()],
  exports: [MqttLogicService],
})
export class MqttLogicModule {}
