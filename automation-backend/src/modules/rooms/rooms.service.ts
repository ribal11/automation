import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Room } from './entities/room.entity';
import { EntityManager, Repository } from 'typeorm';
import { CreateRoomDto } from './dto/create-room.dto';

@Injectable()
export class RoomsService {
  constructor(@InjectRepository(Room) private roomRepository: Repository<Room>) {}

  async fetchAll(): Promise<Room[]> {
    return await this.roomRepository.find();
  }

  async create(room: CreateRoomDto, manager: EntityManager): Promise<Room> {
    const repo = manager ? manager.getRepository(Room) : this.roomRepository;
    const newRoom = repo.create(room);
    await repo.save(newRoom);
    return newRoom;
  }

  async deleteAll(manager: EntityManager) {
    const repo = manager ? manager.getRepository(Room) : this.roomRepository;
    await repo.clear();
  }
}
