import { Injectable } from '@nestjs/common';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';
import { PrismaService } from 'src/prisma.service';
import { DetalleFacturasService } from 'src/detalle-facturas/detalle-facturas.service';
import { DetalleFactura } from '@prisma/client';

@Injectable()
export class FacturasService {
  constructor(private prisma: PrismaService, private detalleFacturaService: DetalleFacturasService) {}


  async create(createFacturaDto: CreateFacturaDto) {
  const factura = await this.prisma.factura.create({
    data: {
      disponible: true,
      fecha: new Date(),
      total: 0,
      nombreFantasia: createFacturaDto.nombreFantasia,
      fechaFundacion: createFacturaDto.fechaFundacion,
      usuarioId: createFacturaDto.usuarioId,
    },  
  });

  const detalles: DetalleFactura[] = [];


  for (const detalle of createFacturaDto.detalles ?? []) {
    const creado = await this.detalleFacturaService.create({
      facturaId: factura.id,
      productoId: detalle.productoId,
      cantidad: detalle.cantidad,
    });
    detalles.push(creado);
  }

  const total = detalles.reduce((sum, d) => sum + d.subtotal, 0);

  await this.prisma.factura.update({
    where: { id: factura.id },
    data: { total },
  });


  return factura;
}


  findAll() {
    return this.prisma.factura.findMany({
      where: { deletedAt: null },
      include: {
        detalles: {          
          include: {         
            producto: true,  
          },
        },
        usuario: true,
      },
    });
  }


  async findOne(id: number) {
    return this.prisma.factura.findFirst({
      where: { id, deletedAt: null },
      include: {
        usuario: true, 
        detalles: {
          include: {
            producto: true,
          },
        },
      },
    });
  }


  update(id: number, updateFacturaDto: UpdateFacturaDto) {
    return this.prisma.factura.update({
      where: { id },
      data: updateFacturaDto,
    });
  }


  async remove(id: number) {

    const detalles = await this.prisma.detalleFactura.findMany({
      where: { facturaId: id, deletedAt: null },
    });

    for (const detalle of detalles) {
      await this.prisma.detalleFactura.update({
        where: { id: detalle.id },
        data: { deletedAt: new Date() },
      });
    }

    await this.prisma.factura.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    return "Factura y detalles eliminados lógicamente.";
  }

}
