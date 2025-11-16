import { Transform } from 'class-transformer';
import { IsBoolean, IsString, IsUUID } from 'class-validator';

export class RuleDto {
  @IsUUID()
  id: string;

  @IsBoolean()
  status?: boolean;

  @IsString()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    if (!isNaN(value)) return Number(value);
    return value;
  })
  value?: string | number | boolean;
}
