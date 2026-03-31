import { IsArray, IsOptional, IsString, ValidateNested } from 'class-validator';
import { CreateRuleDto } from './create-rule.dto';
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

  @IsOptional()
  @IsString()
  topic_name: string;

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateRuleDto)
  rules: CreateRuleDto[];
}
