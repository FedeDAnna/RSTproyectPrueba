import { Module } from '@nestjs/common';
import { FacturasService } from './facturas.service';
import { FacturasController } from './facturas.controller';
import { PrismaService } from 'src/prisma.service';
import { DetalleFacturasService } from 'src/detalle-facturas/detalle-facturas.service';

@Module({
  controllers: [FacturasController],
  providers: [PrismaService, FacturasService,DetalleFacturasService],
})
export class FacturasModule {}
