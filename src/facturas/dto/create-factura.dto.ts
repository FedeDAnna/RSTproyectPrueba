import { Type } from "class-transformer";
import {
  IsArray,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from "class-validator";
import { CreateDetalleFacturaDto } from "src/detalle-facturas/dto/create-detalle-factura.dto";

export class CreateFacturaDto {
  @IsString()
  nombreFantasia: string;

  @IsString()
  fechaFundacion: string;

  @IsNumber()
  usuarioId: number;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateDetalleFacturaDto)
  detalles?: CreateDetalleFacturaDto[];
}
