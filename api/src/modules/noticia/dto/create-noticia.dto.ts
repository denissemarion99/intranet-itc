import { IsString, IsOptional, IsBoolean, IsInt, MinLength } from 'class-validator';

export class CreateNoticiaDto {
  @IsString({ message: 'El título debe ser un texto válido' })
  @MinLength(3, { message: 'El título debe tener al menos 3 caracteres' })
  titulo: string;

  @IsString({ message: 'El contenido debe ser texto válido' })
  @MinLength(10, { message: 'El contenido debe tener al menos 10 caracteres' })
  contenido: string;

  @IsOptional()
  @IsInt({ message: 'El autor_id debe ser un número entero' })
  autor_id?: number;

  @IsOptional()
  @IsBoolean({ message: 'El campo visible debe ser verdadero o falso' })
  visible?: boolean;
}

