import { Module } from '@nestjs/common';
import { DeviceTypesController } from './device_types.controller';
import { DeviceTypesService } from './device_types.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeviceType } from './entities/device_types..entity';

@Module({
  imports: [TypeOrmModule.forFeature([DeviceType])],
  controllers: [DeviceTypesController],
  providers: [DeviceTypesService],
  exports: [DeviceTypesService],
})
export class DeviceTypesModule {}
