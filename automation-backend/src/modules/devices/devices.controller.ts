import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { DevicesService } from './devices.service';
import { RuleDto } from './dto/rule.dto';

@Controller('devices')
export class DevicesController {
  constructor(private devicesService: DevicesService) {}

  @Get()
  getAll() {
    return this.devicesService.fetchAll();
  }

  @Patch(':id')
  updateDeviceRules(@Body() body: RuleDto[], @Param('id') device_id: string) {
    return this.updateDeviceRules(body, device_id);
  }
}
