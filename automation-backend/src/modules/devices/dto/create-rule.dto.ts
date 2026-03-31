import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional, IsString, IsUUID } from 'class-validator';

export class CreateRuleDto {
  @IsOptional()
  @IsUUID()
  id?: string;

  @IsBoolean()
  status: boolean;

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
