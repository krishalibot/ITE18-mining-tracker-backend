import { ApiProperty } from '@nestjs/swagger';
import { IsInt } from 'class-validator';

export class AdjustStockDto {
  @ApiProperty({ type: Number, description: 'Non-zero integer stock change' })
  @IsInt()
  delta: number;
}
