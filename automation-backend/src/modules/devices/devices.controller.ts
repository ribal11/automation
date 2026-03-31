import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { DevicesService } from './devices.service';
import { CreateRuleDto } from './dto/create-rule.dto';

@Controller('devices')
export class DevicesController {
  constructor(private devicesService: DevicesService) {}

  @Get()
  getAll() {
    return this.devicesService.fetchAll();
  }

  @Patch(':id')
  updateDeviceRules(@Body() body: CreateRuleDto[], @Param('id') device_id: string) {
    return this.updateDeviceRules(body, device_id);
  }

  @Patch('status/:id')
  updateDeviceStatus(
    @Param('id') deviceId: string,
    @Body() body: { status: 'On' | 'Off' | 'auto' },
  ) {
    console.log('Updating device status:', { deviceId, status: body.status });
    return this.devicesService.setDeviceStatus(deviceId, body.status);
  }

  @Post()
  testMqttMessage(@Body() body: { topic: string; message: string }) {
    return this.devicesService.MqttMessage(body.topic, body.message);
  }
}
