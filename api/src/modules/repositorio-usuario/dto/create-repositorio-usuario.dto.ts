import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateRepositorioUsuarioDto {
  @IsNotEmpty()
  titulo: string;

  @IsNotEmpty()
  ruta_archivo: string;

  @IsOptional()
  descripcion?: string;

  @IsOptional()
  tipo_mime?: string;

  @IsOptional()
  tamano_bytes?: number;

  @IsOptional()
  extension?: string;
}
