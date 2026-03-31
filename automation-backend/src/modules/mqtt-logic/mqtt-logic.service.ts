import { Injectable } from '@nestjs/common';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { DevicesService } from '@modules/devices/devices.service';
import { Device } from '../devices/entities/devices.entity';
import { Rule } from '../rules/entities/rule.entity';

@Injectable()
export class MqttLogicService {
  constructor(
    private readonly eventEmitter: EventEmitter2,
    private readonly deviceService: DevicesService,
  ) {}
  private pendingTimers: Map<string, NodeJS.Timeout> = new Map();
  private pendingStates: Map<string, any> = new Map();

  @OnEvent('mqtt.device.status')
  handleDeviceStatusEvent(data: { topicId: string; payload: any }) {
    const { topicId, payload } = data;

    const newState = payload.toString();
    if (this.pendingStates.get(topicId) === newState && this.pendingTimers.has(topicId)) {
      return;
    }
    this.pendingStates.set(topicId, newState);

    const existingTimer = this.pendingTimers.get(topicId);
    if (existingTimer) {
      clearTimeout(existingTimer);
    }

    const timer = setTimeout(() => {
      const stableState = this.pendingStates.get(topicId);

      if (stableState === newState) {
        console.log('State stabilized:', stableState);

        this.processRules(topicId, stableState).catch((err) => console.error('Rule error:', err));
      }

      this.pendingTimers.delete(topicId);
    }, 5000);

    this.pendingTimers.set(topicId, timer);
  }

  async processRules(topicId: string, payload: any) {
    const device = await this.deviceService.fetchByTopicId(topicId);
    if (!device) {
      return;
    }

    if (device.status !== 'auto') return;
    const rules = device.rules;
    if (!rules || rules.length === 0) return;
    for (const rule of rules) {
      const condition = rule.condition;
      const value = rule.value;
      console.log(
        `Evaluating rule for device ${device.name}: payload=${payload}, condition=${condition}, value=${value}`,
      );
      switch (condition) {
        case 'gt':
          if (payload > value) {
            this.handleRuleEvent(device, rule, rule.onTrue);
            return;
          }
          break;
        case 'gte':
          if (payload >= value) {
            this.handleRuleEvent(device, rule, rule.onTrue);
            return;
          }
          break;
        case 'lt':
          if (payload < value) {
            this.handleRuleEvent(device, rule, rule.onTrue);
            return;
          }
          break;
        case 'lte':
          if (payload <= value) {
            this.handleRuleEvent(device, rule, rule.onTrue);
            return;
          }
          break;
        case 'eq':
          if (payload === value) {
            this.handleRuleEvent(device, rule, rule.onTrue);
          }
      }
    }
  }
  private handleRuleEvent(device: Device, rule: Rule, condition: string) {
    this.eventEmitter.emit('mqtt.device.action', {
      topic: rule.topic,
      action: condition,
    });
  }
}
