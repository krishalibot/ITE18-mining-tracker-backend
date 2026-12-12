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
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { QuerySuppliersDto } from './dto/query-suppliers.dto';
import { SuppliersService } from './suppliers.service';

@ApiTags('Suppliers')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly suppliersService: SuppliersService) {}

  @Get()
  @Roles('Administrator', 'Site Supervisor', 'Warehouse Clerk')
  @ApiOperation({ summary: 'List suppliers, optionally by name search' })
  findAll(@Query() query: QuerySuppliersDto) {
    return this.suppliersService.findAll(query.search);
  }

  @Get(':id')
  @Roles('Administrator', 'Site Supervisor', 'Warehouse Clerk')
  @ApiOperation({ summary: 'Get a supplier by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.suppliersService.findOne(id);
  }

  @Post()
  @Roles('Administrator', 'Warehouse Clerk')
  @ApiOperation({ summary: 'Create a supplier' })
  create(@Body() dto: CreateSupplierDto) {
    return this.suppliersService.create(dto);
  }

  @Patch(':id')
  @Roles('Administrator', 'Warehouse Clerk')
  @ApiOperation({ summary: 'Update a supplier' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateSupplierDto) {
    return this.suppliersService.update(id, dto);
  }

  @Delete(':id')
  @Roles('Administrator')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete a supplier not used by inventory items' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.suppliersService.remove(id);
  }

  @Get(':id/inventory-items')
  @Roles('Administrator', 'Site Supervisor', 'Warehouse Clerk')
  @ApiOperation({ summary: 'List inventory items supplied by a supplier' })
  findInventoryItems(@Param('id', ParseIntPipe) id: number) {
    return this.suppliersService.findInventoryItems(id);
  }
}
