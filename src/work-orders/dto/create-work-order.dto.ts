import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

const WO_STATUSES = ['Open', 'In Progress', 'On Hold', 'Completed', 'Cancelled'] as const;

export class CreateWorkOrderDto {
  @ApiProperty({ minimum: 1 })
  @IsInt()
  @Min(1)
  equipmentId: number;

  @ApiPropertyOptional({ minimum: 1, nullable: true })
  @IsOptional()
  @IsInt()
  @Min(1)
  assignedEmployeeId?: number | null;

  @ApiProperty({ minLength: 1, maxLength: 1000 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(1000)
  issueDescription: string;

  @ApiProperty({ minimum: 1 })
  @IsInt()
  @Min(1)
  priorityId: number;

  @ApiPropertyOptional({ enum: WO_STATUSES, default: 'Open' })
  @IsOptional()
  @IsIn(WO_STATUSES)
  status?: (typeof WO_STATUSES)[number];
}
