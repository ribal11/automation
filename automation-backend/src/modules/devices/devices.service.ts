import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { Device } from './entities/devices.entity';
import { UpdateRuleDto } from './dto/update-rule.dto';
import { CreateDeviceDto } from './dto/create-device.dto';
import { MqttClientService } from '@modules/mqtt-client/mqtt-client.service';
import { OnEvent } from '@nestjs/event-emitter';
import { DeviceData } from './interfaces/DeviceData.interface';
interface PendingCommand {
  resolve: (status: string) => void;
  reject: (err: Error) => void;
  timeout: NodeJS.Timeout;
}
@Injectable()
export class DevicesService {
  private pendingTimers: Map<string, PendingCommand> = new Map();
  constructor(
    @InjectRepository(Device) private deviceRepository: Repository<Device>,
    private readonly mqttClient: MqttClientService,
  ) {}
  async fetchAll(): Promise<DeviceData[]> {
    const devices = await this.deviceRepository.find({ relations: ['rules', 'device_type'] });
    return devices.map((device) => {
      return {
        id: device.id,
        name: device.name,
        status: device.status,
        device_type: device.device_type.name,
        room_id: device.room_id,
      } as DeviceData;
    });
  }

  async create(
    device: CreateDeviceDto,
    manager?: EntityManager,
    topicId?: number,
  ): Promise<Device> {
    const repo = manager ? manager.getRepository(Device) : this.deviceRepository;
    const latestRecord = await repo.find({
      order: { topic_id: 'DESC' },
      take: 1,
    });
    const latest = latestRecord[0];

    const topic_id = topicId ? topicId : latest ? latest.topic_id + 1 : 1;
    const newDevice = repo.create({ ...device, topic_id });
    await repo.save(newDevice);
    return newDevice;
  }

  async updateRules(rules: UpdateRuleDto[], device_id: string) {
    await this.deviceRepository.update(device_id, { rules });
  }

  async deleteAll(manager: EntityManager) {
    const repo = manager ? manager.getRepository(Device) : this.deviceRepository;
    await repo.clear();
  }

  async fetchByTopicId(topicId: string): Promise<Device | null> {
    return await this.deviceRepository.findOne({
      where: { topic_id: Number(topicId) },
      relations: ['rules'],
    });
  }

  async setDeviceStatus(deviceId: string, status: 'On' | 'Off' | 'auto') {
    const device = await this.deviceRepository.findOneBy({ id: deviceId });
    console.log('Setting device status:', { deviceId, status, device });
    if (!device) {
      throw new Error('Device not found');
    }
    if (status === 'auto') {
      device.status = 'auto';
      return await this.deviceRepository.save(device);
    }
    this.MqttMessage('cmnd/' + device.topic_name + '/POWER', status);
    return await new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        this.pendingTimers.delete(device.topic_name);
        reject(new Error('Failed to update device status: Timeout'));
      }, 5000);

      this.pendingTimers.set(device?.topic_name, {
        resolve: () => {
          clearTimeout(timeout);
          this.pendingTimers.delete(device.topic_name);
          resolve('ok');
        },
        reject: () => {
          clearTimeout(timeout);
          this.pendingTimers.delete(device.topic_name);
          reject(new Error('Failed to update device status: Device did not confirm status change'));
        },
        timeout,
      });
    });
  }

  MqttMessage(topic: string, message: string) {
    return this.mqttClient.sendMessage(topic, message);
  }

  @OnEvent('mqtt.device.power')
  async handleDevicePowerEvent(payload: { device: string; status: string }) {
    const devices = await this.deviceRepository.find({ where: { topic_name: payload.device } });
    const pending = this.pendingTimers.get(payload.device);
    console.log('Received power event:', payload, 'Pending command:', pending);
    if (pending) {
      clearTimeout(pending.timeout);
      pending.resolve(payload.status);
      this.pendingTimers.delete(payload.device);
      for (const device of devices) {
        device.status = payload.status;
        await this.deviceRepository.save(device);
      }
    }
  }
}
