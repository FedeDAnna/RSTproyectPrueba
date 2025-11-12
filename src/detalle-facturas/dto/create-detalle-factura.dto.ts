import { IsNumber } from "class-validator";

export class CreateDetalleFacturaDto {
  @IsNumber()
  productoId: number;

  @IsNumber()
  cantidad: number;
}
