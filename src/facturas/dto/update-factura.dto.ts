import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturaDto } from './create-factura.dto';
import { IsBoolean, IsDate, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateFacturaDto {
  @IsBoolean()
  disponible?: boolean;

  @IsOptional()
  @IsDate()
  fecha?: Date;

  @IsOptional()
  @IsNumber()
  total?: number;

  @IsOptional()
  @IsString()
  nombreFantasia?: string;

  @IsOptional()
  @IsString()
  fechaFundacion?: string;

  @IsOptional()
  @IsNumber()
  usuarioId?: number;
}
