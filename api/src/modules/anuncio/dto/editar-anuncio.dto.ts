import { IsOptional } from 'class-validator';

export class EditarAnuncioDto {
  @IsOptional()
  titulo?: string;

  @IsOptional()
  mensaje?: string;

  @IsOptional()
  fecha_expiracion?: Date;

  @IsOptional()
  visible?: boolean;
}
