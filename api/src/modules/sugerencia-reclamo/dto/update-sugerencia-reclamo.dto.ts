import { PartialType } from '@nestjs/mapped-types';
import { CreateSugerenciaReclamoDto } from './create-sugerencia-reclamo.dto';

export class UpdateSugerenciaReclamoDto extends PartialType(CreateSugerenciaReclamoDto) {}
