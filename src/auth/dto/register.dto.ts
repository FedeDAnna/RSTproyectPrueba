import { Transform, Type } from "class-transformer";
import { IsBoolean, IsDate, IsEmail, IsNotEmpty, IsOptional, IsString, Min, MinLength } from "class-validator";

export class RegisterDto {
    @IsString()
    @Transform(({ value }) => value.trim())
    @MinLength(1)
    nombreCompleto: string;

    @IsEmail()
    @IsNotEmpty()
    email: string; 
     
    @IsString()
    @MinLength(6)
    @Transform(({ value }) => value.trim())
    password: string;


    @IsBoolean()
    @IsOptional()
    disponible: boolean;
    @IsNotEmpty()
    @Type(() => Date)
    @IsDate()
    fechaNacimiento: Date;
    @IsNotEmpty()
    @IsString()
    dni: string;
    @IsNotEmpty()
    @IsString()
    sexo: string;
    @IsNotEmpty()
    @IsString()
    estadoCivil: string;
}