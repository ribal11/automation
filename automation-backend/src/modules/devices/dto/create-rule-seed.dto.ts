import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateRuleSeedDto {
  @IsBoolean()
  status: boolean;

  @IsOptional()
  @IsString()
  topic: string;

  @IsOptional()
  @IsString()
  condition?: string;

  @IsOptional()
  @IsString()
  onTrue?: 'On' | 'Off';

  @IsOptional()
  @IsString()
  onFalse?: 'On' | 'Off';

  @IsString()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    if (!isNaN(value)) return Number(value);
    return value;
  })
  value: string | number | boolean;
}
