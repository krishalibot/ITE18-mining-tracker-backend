import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional } from 'class-validator';
import { SITE_TYPES } from './create-site.dto';

export class QuerySitesDto {
  @ApiPropertyOptional({ enum: SITE_TYPES })
  @IsOptional()
  @IsIn(SITE_TYPES)
  type?: (typeof SITE_TYPES)[number];
}
