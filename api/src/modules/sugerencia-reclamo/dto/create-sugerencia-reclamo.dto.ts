import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateSugerenciaReclamoDto {
  @IsOptional()
  @IsString()
  tipo?: string; // "SUGERENCIA" o "RECLAMO"

  @IsString()
  titulo: string;

  @IsString()
  descripcion: string;

  @IsInt()
  usuario_id: number;
}
