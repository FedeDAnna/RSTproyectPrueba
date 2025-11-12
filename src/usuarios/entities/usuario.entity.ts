import { Type } from "class-transformer";
import { IsBoolean, IsDate, IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class Usuario {

    @IsBoolean()
        @IsOptional()
        disponible: boolean;
    
        @IsEmail()
        @IsNotEmpty()
        email: string;
        @IsString()
        @IsNotEmpty()
        password: string;
        @IsNotEmpty()
        @Type(() => Date)
        @IsDate()
        fechaNacimiento: Date;
        @IsNotEmpty()
        @IsString()
        dni: string;
        @IsNotEmpty()
        @IsString()
        nombreCompleto: string;
        @IsNotEmpty()
        @IsString()
        sexo: string;
        @IsNotEmpty()
        @IsString()
        estadoCivil: string;
    
}
