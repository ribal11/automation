import { DeviceType } from '@/modules/device_types/entities/device_types..entity';
import { Room } from '@modules/rooms/entities/room.entity';
import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Rule } from '@/modules/rules/entities/rule.entity';

@Entity('devices')
export class Device {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'integer' })
  topic_id: number;

  @Column('varchar')
  topic_name: string;

  @Column({ type: 'nvarchar' })
  name: string;

  @Column({ type: 'nvarchar', default: 'on' })
  status: string;

  @Column({ type: 'boolean', default: true })
  is_online: boolean;

  @Column({ type: 'varchar', length: 50 })
  firmware_version: string;

  @Column({ type: 'uuid' })
  room_id: string;

  @Column({ type: 'uuid' })
  device_type_id: string;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updated_at: Date;

  @ManyToOne(() => Room)
  @JoinColumn({ name: 'room_id' })
  room: Room;

  @ManyToOne(() => DeviceType)
  @JoinColumn({ name: 'device_type_id' })
  device_type: DeviceType;

  @OneToMany(() => Rule, (rule) => rule.device, { cascade: true })
  rules?: Rule[];
}
