import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateProductoDto {
    @IsBoolean()
    @IsNotEmpty()
    disponible: boolean;

    @IsString()
    @IsNotEmpty()
    nombre: string;

    @IsNumber()
    @IsNotEmpty()
    precioUnitario: number

    @IsString()
    @IsOptional()
    descripcion?: string;
    
    @IsNumber()
    stock: number;
}
