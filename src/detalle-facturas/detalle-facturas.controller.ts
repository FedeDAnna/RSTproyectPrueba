import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { DetalleFacturasService } from './detalle-facturas.service';
import { CreateDetalleFacturaDto } from './dto/create-detalle-factura.dto';
import { UpdateDetalleFacturaDto } from './dto/update-detalle-factura.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from 'src/auth/guard/auth.guard';
@ApiTags('detalle-facturas')
@Controller('detalle-facturas')
export class DetalleFacturasController {
  constructor(private readonly detalleFacturasService: DetalleFacturasService) {}
@UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @Post()
  create(@Body() createDetalleFacturaDto: CreateDetalleFacturaDto) {
    return this.detalleFacturasService.create(createDetalleFacturaDto);
  }
@UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @Get()
  findAll() {
    return this.detalleFacturasService.findAll();
  }
@UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.detalleFacturasService.findOne(+id);
  }
@UseGuards(AuthGuard
  
)
  @ApiBearerAuth('access-token')
  @Patch(':id')
  update(@Param('id') id: number, @Body() updateDetalleFacturaDto: UpdateDetalleFacturaDto) {
    return this.detalleFacturasService.update(+id, updateDetalleFacturaDto);
  }
@UseGuards(AuthGuard)
  @ApiBearerAuth('access-token')
  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.detalleFacturasService.remove(+id);
  }
}
