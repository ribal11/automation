import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeviceType } from './entities/device_types..entity';
import { EntityManager, Repository } from 'typeorm';
import { CreateDevicetypeDto } from './dto/create-device-type.dto';

@Injectable()
export class DeviceTypesService {
  constructor(@InjectRepository(DeviceType) private deviceTypeRepository: Repository<DeviceType>) {}

  async fetchAll(): Promise<DeviceType[]> {
    return await this.deviceTypeRepository.find();
  }

  async create(deviceType: CreateDevicetypeDto, manager?: EntityManager): Promise<DeviceType> {
    const repo = manager ? manager.getRepository(DeviceType) : this.deviceTypeRepository;
    const newDeviceType = repo.create(deviceType);
    await repo.save(newDeviceType);
    return newDeviceType;
  }

  async createBulk(deviceType: CreateDevicetypeDto[]) {
    const newDeviceType = this.deviceTypeRepository.create(deviceType);
    await this.deviceTypeRepository.save(newDeviceType);
  }

  async deleteAll(manager: EntityManager) {
    const repo = manager ? manager.getRepository(DeviceType) : this.deviceTypeRepository;
    await repo.clear();
  }
}
