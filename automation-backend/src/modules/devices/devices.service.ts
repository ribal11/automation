import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Device } from './entities/devices.entity';
import { RuleDto } from './dto/rule.dto';

@Injectable()
export class DevicesService {
  constructor(@InjectRepository(Device) private deviceRepository: Repository<Device>) {}
  async fetchAll(): Promise<Device[]> {
    return await this.deviceRepository.find({ relations: ['rules'] });
  }

  async create(device: Partial<Device>): Promise<Device> {
    const newDevice = this.deviceRepository.create(device);
    await this.deviceRepository.save(newDevice);
    return newDevice;
  }

  async updateRules(rules: RuleDto[], device_id: string) {
    await this.deviceRepository.update(device_id, { rules });
  }
}
