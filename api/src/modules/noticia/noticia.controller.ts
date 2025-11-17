import { Controller, Get, Post, Patch, Delete, Param, Body, UseGuards } from '@nestjs/common';
import { NoticiaService } from './noticia.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('noticia')
@UseGuards(JwtAuthGuard)
export class NoticiaController {
  constructor(private readonly service: NoticiaService) {}

  @Get('listar')
  listar() { return this.service.listar(); }

  @Get(':id')
  detalle(@Param('id') id: string) {
    return this.service.detalle(+id);
  }

  @UseGuards(RolesGuard)
  @Roles('RRHH')
  @Post('crear')
  crear(@Body() dto: any) {
    return this.service.crear(dto);
  }

  @UseGuards(RolesGuard)
  @Roles('RRHH')
  @Patch(':id')
  editar(@Param('id') id: string, @Body() dto: any) {
    return this.service.editar(+id, dto);
  }

  @UseGuards(RolesGuard)
  @Roles('RRHH')
  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.service.eliminar(+id);
  }
}
