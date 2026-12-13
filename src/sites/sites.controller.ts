import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from '../auth/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateSiteDto } from './dto/create-site.dto';
import { UpdateSiteDto } from './dto/update-site.dto';
import { QuerySitesDto } from './dto/query-sites.dto';
import { SitesService } from './sites.service';

@ApiTags('Sites')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('sites')
export class SitesController {
  constructor(private readonly sitesService: SitesService) {}

  @Get()
  @ApiOperation({ summary: 'List site locations, optionally filtered by type' })
  findAll(@Query() query: QuerySitesDto) {
    return this.sitesService.findAll(query.type);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a site location by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.sitesService.findOne(id);
  }

  @Post()
  @Roles('Administrator')
  @ApiOperation({ summary: 'Create a site location' })
  create(@Body() dto: CreateSiteDto) {
    return this.sitesService.create(dto);
  }

  @Patch(':id')
  @Roles('Administrator')
  @ApiOperation({ summary: 'Update a site location' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSiteDto) {
    return this.sitesService.update(id, dto);
  }

  @Delete(':id')
  @Roles('Administrator')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete an empty site location' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.sitesService.remove(id);
  }

  @Get(':id/equipment')
  @ApiOperation({ summary: 'List equipment at a site' })
  findEquipment(@Param('id', ParseIntPipe) id: number) {
    return this.sitesService.findEquipment(id);
  }

  @Get(':id/inventory-items')
  @Roles('Administrator', 'Site Supervisor', 'Heavy Equipment Mechanic', 'Warehouse Clerk')
  @ApiOperation({ summary: 'List inventory items at a warehouse site' })
  findInventoryItems(@Param('id', ParseIntPipe) id: number) {
    return this.sitesService.findInventoryItems(id);
  }
}
