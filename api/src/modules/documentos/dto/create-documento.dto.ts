import { IsOptional, IsString, IsInt } from 'class-validator';

export class CreateDocumentoDto {
  @IsString()
  titulo: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsString()
  categoria?: string;

  @IsOptional()
  @IsInt()
  autor_id?: number;
}
