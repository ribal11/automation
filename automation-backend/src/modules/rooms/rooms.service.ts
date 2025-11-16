import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Room } from './entities/room.entity';
import { Repository } from 'typeorm';
import { CreateRoomDto } from './dto/create-room.dto';

@Injectable()
export class RoomsService {
  constructor(@InjectRepository(Room) private roomRepository: Repository<Room>) {}

  async fetchAll(): Promise<Room[]> {
    return await this.roomRepository.find();
  }

  async create(room: CreateRoomDto): Promise<Room> {
    const newRoom = this.roomRepository.create(room);
    await this.roomRepository.save(newRoom);
    return newRoom;
  }
}
