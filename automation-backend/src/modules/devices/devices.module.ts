import { Module } from '@nestjs/common';
import { DevicesController } from './devices.controller';
import { DevicesService } from './devices.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Device } from './entities/devices.entity';
import { MqttClientModule } from '@modules/mqtt-client/mqtt-client.module';

@Module({
  imports: [TypeOrmModule.forFeature([Device]), MqttClientModule],
  controllers: [DevicesController],
  providers: [DevicesService],
  exports: [DevicesService],
})
export class DevicesModule {}
