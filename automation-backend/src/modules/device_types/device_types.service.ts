import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeviceType } from './entities/device_types..entity';
import { Repository } from 'typeorm';
import { CreateDevicetypeDto } from './dto/create-device-type.dto';

@Injectable()
export class DeviceTypesService {
  constructor(@InjectRepository(DeviceType) private deviceTypeRepository: Repository<DeviceType>) {}

  async fetchAll(): Promise<DeviceType[]> {
    return await this.deviceTypeRepository.find();
  }

  async create(deviceType: CreateDevicetypeDto): Promise<DeviceType> {
    const newDeviceType = this.deviceTypeRepository.create(deviceType);
    await this.deviceTypeRepository.save(newDeviceType);
    return newDeviceType;
  }
}
