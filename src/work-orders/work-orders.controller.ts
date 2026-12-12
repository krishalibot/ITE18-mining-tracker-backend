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
import { AddWorkOrderPartDto } from './dto/add-work-order-part.dto';
import { CreateWorkOrderDto } from './dto/create-work-order.dto';
import { UpdateWorkOrderPartDto } from './dto/update-work-order-part.dto';
import { UpdateWorkOrderDto } from './dto/update-work-order.dto';
import { QueryWorkOrdersDto } from './dto/query-work-orders.dto';
import { WorkOrdersService } from './work-orders.service';

@ApiTags('Work Orders')
@ApiBearerAuth()
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Controller('work-orders')
export class WorkOrdersController {
  constructor(private readonly workOrdersService: WorkOrdersService) {}

  @Post()
  @Roles('Administrator', 'Site Supervisor', 'Heavy Equipment Mechanic')
  @ApiOperation({ summary: 'Create a maintenance work order' })
  create(@Body() dto: CreateWorkOrderDto) {
    return this.workOrdersService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List work orders with optional filters' })
  findAll(@Query() query: QueryWorkOrdersDto) {
    return this.workOrdersService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a work order by ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.workOrdersService.findOne(id);
  }

  @Patch(':id')
  @Roles('Administrator', 'Site Supervisor', 'Heavy Equipment Mechanic')
  @ApiOperation({ summary: 'Update a work order' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateWorkOrderDto,
  ) {
    return this.workOrdersService.update(id, dto);
  }

  @Delete(':id')
  @Roles('Administrator', 'Site Supervisor')
  @ApiOperation({ summary: 'Delete a work order and restore used part stock' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.workOrdersService.remove(id);
  }

  @Get(':id/parts')
  @ApiOperation({ summary: 'List parts recorded on a work order' })
  listParts(@Param('id', ParseIntPipe) id: number) {
    return this.workOrdersService.listParts(id);
  }

  @Post(':id/parts')
  @Roles('Administrator', 'Site Supervisor', 'Heavy Equipment Mechanic', 'Warehouse Clerk')
  @ApiOperation({ summary: 'Add a part and deduct inventory stock' })
  addPart(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: AddWorkOrderPartDto,
  ) {
    return this.workOrdersService.addPart(id, dto);
  }

  @Patch(':id/parts/:itemId')
  @Roles('Administrator', 'Site Supervisor', 'Heavy Equipment Mechanic', 'Warehouse Clerk')
  @ApiOperation({ summary: 'Update the quantity of a work-order part' })
  updatePart(
    @Param('id', ParseIntPipe) id: number,
    @Param('itemId', ParseIntPipe) itemId: number,
    @Body() dto: UpdateWorkOrderPartDto,
  ) {
    return this.workOrdersService.updatePart(id, itemId, dto);
  }

  @Delete(':id/parts/:itemId')
  @Roles('Administrator', 'Site Supervisor', 'Heavy Equipment Mechanic', 'Warehouse Clerk')
  @ApiOperation({ summary: 'Remove a work-order part and restore inventory stock' })
  removePart(
    @Param('id', ParseIntPipe) id: number,
    @Param('itemId', ParseIntPipe) itemId: number,
  ) {
    return this.workOrdersService.removePart(id, itemId);
  }
}
