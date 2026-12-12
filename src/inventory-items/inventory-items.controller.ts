import {
  Body,
  Controller,
  Delete,
  Get,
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
import { AdjustStockDto } from './dto/adjust-stock.dto';
import { CreateInventoryItemDto } from './dto/create-inventory-item.dto';
import { UpdateInventoryItemDto } from './dto/update-inventory-item.dto';
import { QueryInventoryItemsDto } from './dto/query-inventory-items.dto';
import { InventoryItemsService } from './inventory-items.service';

@ApiTags('Inventory Items')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('inventory-items')
export class InventoryItemsController {
  constructor(private readonly inventoryItemsService: InventoryItemsService) {}

  @Post()
  @Roles('Administrator', 'Site Supervisor', 'Warehouse Clerk')
  @ApiOperation({ summary: 'Create an inventory item' })
  create(@Body() dto: CreateInventoryItemDto) {
    return this.inventoryItemsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List inventory items with optional filters' })
  findAll(@Query() query: QueryInventoryItemsDto) {
    return this.inventoryItemsService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an inventory item by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.inventoryItemsService.findOne(id);
  }

  @Patch(':id')
  @Roles('Administrator', 'Site Supervisor', 'Warehouse Clerk')
  @ApiOperation({ summary: 'Update an inventory item' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateInventoryItemDto,
  ) {
    return this.inventoryItemsService.update(id, dto);
  }

  @Patch(':id/adjust-stock')
  @Roles('Administrator', 'Site Supervisor', 'Warehouse Clerk', 'Heavy Equipment Mechanic')
  @ApiOperation({ summary: 'Adjust inventory stock by a positive or negative integer' })
  adjustStock(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AdjustStockDto,
  ) {
    return this.inventoryItemsService.adjustStock(id, dto);
  }

  @Delete(':id')
  @Roles('Administrator')
  @ApiOperation({ summary: 'Delete an inventory item not referenced by other records' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.inventoryItemsService.remove(id);
  }
}
