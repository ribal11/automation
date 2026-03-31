import { Injectable } from '@nestjs/common';
import { DataSource, EntityManager } from 'typeorm';

import { RoomsService } from '@modules/rooms/rooms.service';
import { DeviceTypesService } from '@modules/device_types/device_types.service';
import { DevicesService } from '@modules/devices/devices.service';
import { RulesService } from '@modules/rules/rules.service';

import { CreateRoomDto } from '@modules/rooms/dto/create-room.dto';
import { CreateDevicetypeDto } from '@modules/device_types/dto/create-device-type.dto';
import { CreateDeviceDto } from '@modules/devices/dto/create-device.dto';
import { CreateRuleDto } from '@modules/devices/dto/create-rule.dto';
import { CreateRuleSeedDto } from '@modules/devices/dto/create-rule-seed.dto';

import { Room } from '@modules/rooms/entities/room.entity';

@Injectable()
export class SeedService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly roomsService: RoomsService,
    private readonly deviceTypesService: DeviceTypesService,
    private readonly devicesService: DevicesService,
    private readonly rulesService: RulesService,
  ) {}

  private generateRoom(): CreateRoomDto {
    return {
      floor: 1,
      name: 'bathroom',
    };
  }

  private generateDeviceType(): CreateDevicetypeDto[] {
    return [
      {
        description: 'Measures the electrical current in Amperes',
        name: 'Electrical Current Sensor',
      },
      {
        description: 'Controls the power supply to a device by opening or closing the circuit',
        name: 'Relay',
      },
    ];
  }

  private generateRule(
    topicName: string,
    onTrue: 'On' | 'Off',
    onFalse: 'On' | 'Off',
    value: string,
    condition: 'eq' | 'gt' | 'lt' | 'lte' | 'gte',
  ): CreateRuleSeedDto {
    return {
      status: false,
      value: value,
      condition: condition,
      onTrue: onTrue,
      onFalse: onFalse,
      topic: `cmnd/${topicName}/POWER`,
    };
  }

  private generateDevice(
    device_type_id: string,
    room_id: string,
    name: string,
    topic_name: string,
    rules: CreateRuleDto[] = [],
  ): CreateDeviceDto {
    return {
      device_type_id,
      firmware_version: '1.0',
      name,
      room_id,
      topic_name,
      rules,
    };
  }

  private async createRoom(manager: EntityManager): Promise<Room> {
    return this.roomsService.create(this.generateRoom(), manager);
  }

  private async createDeviceType(room_id: string, manager: EntityManager) {
    await Promise.all(
      this.generateDeviceType().map(async (device_type) => {
        const savedDeviceType = await this.deviceTypesService.create(device_type, manager);

        if (savedDeviceType.name === 'Relay') {
          const rule1 = this.generateRule('boiler', 'On', 'Off', '1', 'eq');
          const rule2 = this.generateRule('boiler', 'Off', 'On', '0', 'eq');
          await this.devicesService.create(
            this.generateDevice(savedDeviceType.id, room_id, 'Boiler', 'boiler', [rule1, rule2]),
            manager,
            1,
          );
        }

        if (savedDeviceType.name === 'Electrical Current Sensor') {
          await this.devicesService.create(
            this.generateDevice(savedDeviceType.id, room_id, 'Electricity Sensor', 'Electricity'),
            manager,
            2,
          );
        }
      }),
    );
  }

  private async clearDatabase(manager: EntityManager) {
    await this.rulesService.deleteAll(manager);
    await this.devicesService.deleteAll(manager);
    await this.deviceTypesService.deleteAll(manager);
    await this.roomsService.deleteAll(manager);
  }

  async seed() {
    await this.dataSource.transaction(async (manager) => {
      await this.clearDatabase(manager);

      const room = await this.createRoom(manager);
      await this.createDeviceType(room.id, manager);
    });
  }
}
