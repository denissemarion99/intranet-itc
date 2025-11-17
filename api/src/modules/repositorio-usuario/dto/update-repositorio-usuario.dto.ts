import { PartialType } from '@nestjs/mapped-types';
import { CreateRepositorioUsuarioDto } from './create-repositorio-usuario.dto';

export class UpdateRepositorioUsuarioDto extends PartialType(CreateRepositorioUsuarioDto) {}
