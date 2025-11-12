import { Module } from '@nestjs/common';
import { DetalleFacturasService } from './detalle-facturas.service';
import { DetalleFacturasController } from './detalle-facturas.controller';
import { PrismaService } from 'src/prisma.service';

@Module({
  controllers: [DetalleFacturasController],
  providers: [DetalleFacturasService,PrismaService],
})
export class DetalleFacturasModule {}
