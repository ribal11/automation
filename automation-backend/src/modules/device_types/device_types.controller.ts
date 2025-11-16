import { Body, Controller, Get, Post } from '@nestjs/common';
import { DeviceTypesService } from './device_types.service';
import { CreateDevicetypeDto } from './dto/create-device-type.dto';

@Controller('device-types')
export class DeviceTypesController {
  constructor(private deviceTypeService: DeviceTypesService) {}

  @Get()
  getAll() {
    return this.deviceTypeService.fetchAll();
  }

  @Post()
  create(@Body() deviceType: CreateDevicetypeDto) {
    return this.deviceTypeService.create(deviceType);
  }
}
