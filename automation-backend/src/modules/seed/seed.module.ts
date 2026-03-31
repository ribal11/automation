import { Module } from '@nestjs/common';
import { SeedService } from './seed.service';
import { configService } from '@/common/config/config.database';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeviceType } from '@modules/device_types/entities/device_types..entity';
import { Room } from '@modules/rooms/entities/room.entity';
import { Device } from '@modules/devices/entities/devices.entity';
import { Rule } from '@modules/rules/entities/rule.entity';
import { RoomsModule } from '../rooms/rooms.module';
import { DeviceTypesModule } from '../device_types/device_types.module';
import { DevicesModule } from '../devices/devices.module';
import { RulesModule } from '../rules/rules.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(configService.getTypeOrmConfig()),
    TypeOrmModule.forFeature([DeviceType, Room, Device, Rule]),
    RoomsModule,
    DeviceTypesModule,
    DevicesModule,
    RulesModule,
  ],
  providers: [SeedService],
  exports: [SeedService],
})
export class SeedModule {}
