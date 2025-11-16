import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator';
import { RuleDto } from './rule.dto';
import { Type } from 'class-transformer';

export class CreateDeviceDto {
  @IsString()
  name: string;

  @IsString()
  firmware_version: string;

  @IsString()
  room_id: string;

  @IsString()
  device_type_id: string;

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => RuleDto)
  appointments_services: RuleDto[];
}
