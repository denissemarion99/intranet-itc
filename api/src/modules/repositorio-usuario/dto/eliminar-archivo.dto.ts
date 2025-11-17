import { IsNotEmpty } from 'class-validator';

export class EliminarArchivoDto {
  @IsNotEmpty()
  id: number;
}
