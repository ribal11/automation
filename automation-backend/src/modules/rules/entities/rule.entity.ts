import { Device } from '@/modules/devices/entities/devices.entity';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity('rules')
export class Rule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'boolean' })
  status: boolean;

  @Column({ type: 'varchar', length: 10 })
  condition: 'gt' | 'gte' | 'lt' | 'lte' | 'eq';

  @Column({ type: 'simple-json', length: 50 })
  value: number | string | boolean;

  @Column({ type: 'varchar', length: 100 })
  topic: string;

  @Column({ type: 'varchar', length: 3 })
  onTrue: 'on' | 'off';

  @Column({ type: 'varchar', length: 3 })
  onFalse: 'on' | 'off';

  @Column({ type: 'uuid' })
  device_id: string;

  @ManyToOne(() => Device)
  @JoinColumn({ name: 'device_id' })
  device: Device;
}
