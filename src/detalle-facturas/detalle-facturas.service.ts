import { Injectable } from '@nestjs/common';
import { CreateDetalleFacturaDto } from './dto/create-detalle-factura.dto';
import { UpdateDetalleFacturaDto } from './dto/update-detalle-factura.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class DetalleFacturasService {

  constructor(private prisma: PrismaService) {}
  async create(data: { facturaId?: number; productoId: number; cantidad: number }) {
    const producto = await this.prisma.producto.findUnique({
      where: { id: data.productoId },
    });

    if (!producto) {
      throw new Error(`Producto con id ${data.productoId} no encontrado`);
    }

    const subtotal = producto.precioUnitario * data.cantidad;

    return this.prisma.detalleFactura.create({
      data: {
        facturaId: data.facturaId!,
        productoId: data.productoId,
        cantidad: data.cantidad,
        subtotal,
        disponible: true,
      },
    });
  }


  findAll() {
    return this.prisma.detalleFactura.findMany({
      where: { deletedAt: null },
    });
  }

  findOne(id: number) {
    return this.prisma.detalleFactura.findFirst({
      where: { id, deletedAt: null },
    });
  }

  update(id: number, updateDetalleFacturaDto: UpdateDetalleFacturaDto) {
    return this.prisma.detalleFactura.update({
      where: { id },
      data: updateDetalleFacturaDto,
    });
  }

  remove(id: number) {
    return this.prisma.detalleFactura.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
