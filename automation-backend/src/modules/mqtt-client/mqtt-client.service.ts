import { Injectable } from '@nestjs/common';
// import { ClientProxy } from '@nestjs/microservices';
import mqtt from 'mqtt';
import { OnEvent } from '@nestjs/event-emitter';
@Injectable()
export class MqttClientService {
  private client: mqtt.MqttClient;

  constructor() {
    if (process.env.SEEDING === 'true') {
      console.log('Seeding mode – MQTT not started');
      return;
    }
    const url = process.env.MQTT_URL || 'mqtt://localhost:1883';
    this.client = mqtt.connect(url);

    this.client.on('connect', () => {
      console.log('MQTT connected');
    });

    this.client.on('error', (err) => {
      console.error('MQTT error:', err);
    });
  }

  sendMessage(topic: string, message: string) {
    this.client.publish(topic, message); // PLAIN string
  }

  @OnEvent('mqtt.device.action')
  handleDeviceActionEvent(payload: { topic: string; action: string }) {
    console.log('Received device action event:', payload);
    this.sendMessage(payload.topic, payload.action);
  }
}
