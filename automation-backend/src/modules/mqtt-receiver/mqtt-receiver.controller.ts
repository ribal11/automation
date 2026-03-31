import { Controller } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Ctx, MessagePattern, MqttContext, Payload } from '@nestjs/microservices';
interface PendingCommand {
  resolve: (status: string) => void;
  reject: (err: Error) => void;
  timeout: NodeJS.Timeout;
}
// mqtt pattern received =>sensor/topicId of the devices that will be affected by this message/status
//note: later topicId would be the topicId of the sensor and then we could create a junction table of all the devices that are interserted with this data.
@Controller('mqtt-receiver')
export class MqttReceiverController {
  constructor(private readonly eventEmitter: EventEmitter2) {}
  private pendingCommands: Map<string, PendingCommand> = new Map();
  @MessagePattern('sensor/+/status')
  handleDeviceStatus(@Payload() payload: any, @Ctx() ctx: MqttContext) {
    const topicId = ctx.getTopic().split('/')[1];
    if (!topicId) {
      return;
    }
    this.eventEmitter.emit('mqtt.device.status', {
      topicId,
      payload,
    });
  }

  @MessagePattern('stat/+/POWER')
  handlePowerConfirmation(@Payload() payload: any, @Ctx() ctx: MqttContext) {
    const device = ctx.getTopic().split('/')[1];
    const status = payload.toString();

    this.eventEmitter.emit('mqtt.device.power', { device, status });
  }
}
