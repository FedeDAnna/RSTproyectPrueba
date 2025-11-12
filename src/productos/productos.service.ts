import { Injectable } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class ProductosService {

  constructor(private prisma: PrismaService) {}

  create(producto: CreateProductoDto) {
    return this.prisma.producto.create({
      data: producto,
    });
  }

  findAll() {
    return this.prisma.producto.findMany({
      where: { deletedAt: null },
    });
  }

  findOne(id: number) {
    return this.prisma.producto.findFirst({
      where: { id, deletedAt: null },
    });
  }

  update(id: number, updateProductoDto: UpdateProductoDto) {
    return this.prisma.producto.update({
      where: { id },
      data: updateProductoDto,
    });
  }

  remove(id: number) {
    return this.prisma.producto.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}
