import { Transform } from 'class-transformer';
import { IsString, IsUUID } from 'class-validator';

export class UpdateRuleDto {
  @IsUUID()
  id: string;

  @IsString()
  @Transform(({ value }) => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    if (!isNaN(value)) return Number(value);
    return value;
  })
  value?: string | number | boolean;
}
