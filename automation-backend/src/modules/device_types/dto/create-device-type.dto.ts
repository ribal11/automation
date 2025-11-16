import { IsString } from 'class-validator';

export class CreateDevicetypeDto {
  @IsString()
  name: string;

  @IsString()
  description: string;
}
