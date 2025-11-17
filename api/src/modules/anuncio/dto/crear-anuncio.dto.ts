import { IsNotEmpty, IsOptional } from 'class-validator';

export class CrearAnuncioDto {
  @IsNotEmpty()
  titulo: string;

  @IsNotEmpty()
  mensaje: string;

  @IsOptional()
  fecha_expiracion?: Date;
}
