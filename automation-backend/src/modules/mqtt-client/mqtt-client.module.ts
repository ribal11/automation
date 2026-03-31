import { Module, Global } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MqttClientService } from './mqtt-client.service';

@Global()
@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'MQTT_CLIENT',
        transport: Transport.MQTT,
        options: {
          url: process.env.MQTT_URL || 'mqtt://localhost:1883',
        },
      },
    ]),
  ],
  exports: [MqttClientService],
  providers: [MqttClientService],
})
export class MqttClientModule {}
