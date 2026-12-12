import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';

const WO_STATUSES = ['Open', 'In Progress', 'On Hold', 'Completed', 'Cancelled'];

export class QueryWorkOrdersDto {
  @ApiPropertyOptional({ enum: WO_STATUSES })
  @IsOptional()
  @IsIn(WO_STATUSES)
  status?: string;

  @ApiPropertyOptional({ minimum: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  equipmentId?: number;

  @ApiPropertyOptional({ minimum: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  assignedEmployeeId?: number;

  @ApiPropertyOptional({ minimum: 1 })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  priorityId?: number;
}
