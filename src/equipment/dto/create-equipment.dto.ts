import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateEquipmentDto {
  @ApiProperty({ minimum: 1 })
  @IsInt()
  @Min(1)
  brandId: number;

  @ApiProperty({ maxLength: 60 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(60)
  serialNumber: string;

  @ApiProperty({ maxLength: 50 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  category: string;

  @ApiProperty({ minimum: 1 })
  @IsInt()
  @Min(1)
  statusId: number;

  @ApiPropertyOptional({ type: String, nullable: true, example: '2026-12-13' })
  @IsOptional()
  @IsString()
  purchaseDate?: string | null;

  @ApiProperty({ minimum: 1 })
  @IsInt()
  @Min(1)
  locationId: number;
}
