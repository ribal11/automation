import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DevicesModule } from './modules/devices/devices.module';
import { RoomsModule } from './modules/rooms/rooms.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { configService } from './common/config/config.database';
import { DeviceTypesModule } from './modules/device_types/device_types.module';
import { RulesModule } from './modules/rules/rules.module';

@Module({
  imports: [
    DevicesModule,
    RoomsModule,
    TypeOrmModule.forRoot(configService.getTypeOrmConfig()),
    DeviceTypesModule,
    RulesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
