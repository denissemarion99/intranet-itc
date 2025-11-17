import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { DocumentoService } from './documento.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('documento')
export class DocumentoController {
  constructor(private readonly service: DocumentoService) {}

  // usuarios logueados: ver/descargar
  @UseGuards(JwtAuthGuard)
  @Get('listar')
  listar() { return this.service.listar(); }

  @UseGuards(JwtAuthGuard)
  @Get('descargar/:id')
  descargar(@Param('id') id: string) { return this.service.descargar(+id); }

  // RRHH: administrar
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('RRHH')
  @Post('subir')
  subir(@Body() dto: any) { return this.service.subir(dto); }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('RRHH')
  @Patch(':id')
  editar(@Param('id') id: string, @Body() dto: any) { return this.service.editar(+id, dto); }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('RRHH')
  @Delete(':id')
  eliminar(@Param('id') id: string) { return this.service.eliminar(+id); }
}
