import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DevicesModule } from './modules/devices/devices.module';
import { RoomsModule } from './modules/rooms/rooms.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { configService } from './common/config/config.database';
import { DeviceTypesModule } from './modules/device_types/device_types.module';
import { RulesModule } from './modules/rules/rules.module';
import { SeedModule } from './modules/seed/seed.module';
import { MqttClientModule } from './modules/mqtt-client/mqtt-client.module';
import { ConfigModule } from '@nestjs/config';
import { MqttReceiverModule } from './modules/mqtt-receiver/mqtt-receiver.module';
import { MqttLogicModule } from './modules/mqtt-logic/mqtt-logic.module';
@Module({
  imports: [
    DevicesModule,
    RoomsModule,
    TypeOrmModule.forRoot(configService.getTypeOrmConfig()),
    DeviceTypesModule,
    RulesModule,
    SeedModule,
    MqttClientModule,
    ConfigModule.forRoot(),
    MqttReceiverModule,
    MqttLogicModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
