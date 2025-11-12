import { Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { PrismaService } from 'src/prisma.service';
import { Usuario } from '@prisma/client';

@Injectable()
export class UsuariosService {
  constructor(private prisma: PrismaService) {}
  async create(createUsuarioDto: CreateUsuarioDto) {
    return await this.prisma.usuario.create({
      data: createUsuarioDto,
    });
  }

  findAll() {
    return this.prisma.usuario.findMany({
      where: { deletedAt: null },
    });
  }

  findOneByEmail(email: string): Promise<Usuario | null> {
    return this.prisma.usuario.findFirst({
      where: { email, deletedAt: null },
    });
  } 


  findOne(id: number) {
    return this.prisma.usuario.findFirst({
      where: { id, deletedAt: null },
    });
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    return this.prisma.usuario.update({
      where: { id },
      data: updateUsuarioDto,
    });
  }

  async remove(id: number) {

    await this.prisma.usuario.update({
      where: { id },
      data: { deletedAt: new Date() },
    });

    const facturas = await this.prisma.factura.findMany({
      where: { usuarioId: id, deletedAt: null },
    });

    for (const factura of facturas) {
      await this.prisma.factura.update({
        where: { id: factura.id },
        data: { deletedAt: new Date() },
      });

      await this.prisma.detalleFactura.updateMany({
          where: { facturaId: factura.id },
          data: { deletedAt: new Date() },
        });
    }
    return { message: `Usuario ${id} y sus facturas eliminadas lógicamente.` };
  }
}
