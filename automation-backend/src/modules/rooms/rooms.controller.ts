import { Body, Controller, Get, Post } from '@nestjs/common';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create-room.dto';

@Controller('rooms')
export class RoomsController {
  constructor(private roomsService: RoomsService) {}

  @Get()
  getAll() {
    return this.roomsService.fetchAll();
  }

  @Post()
  create(@Body() room: CreateRoomDto) {
    return this.create(room);
  }
}
