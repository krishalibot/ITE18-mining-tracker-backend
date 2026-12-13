import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class AddWorkOrderPartDto {
  @ApiProperty({ minimum: 1 })
  @IsInt()
  @Min(1)
  itemId: number;

  @ApiProperty({ minimum: 1 })
  @IsInt()
  @Min(1)
  quantityUsed: number;
}
