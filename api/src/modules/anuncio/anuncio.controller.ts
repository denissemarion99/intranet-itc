import { Controller, Get, Post, Patch, Delete, Param, Body, Req, UseGuards } from '@nestjs/common';
import { AnuncioService } from './anuncio.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('anuncios')
export class AnuncioController {
  constructor(private readonly anuncios: AnuncioService) {}

  // 👩‍💻 Cualquier usuario logueado puede ver anuncios
  @UseGuards(JwtAuthGuard)
  @Get('listar')
  listar() {
    return this.anuncios.listar();
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  detalle(@Param('id') id: string) {
    return this.anuncios.detalle(+id);
  }

  // 👩‍💼 RRHH crea anuncio
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('RRHH')
  @Post('crear')
  crear(@Req() req: any, @Body() dto: any) {
    return this.anuncios.crear(req.user.userId, dto);
  }

  // 👩‍💼 RRHH edita anuncio
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('RRHH')
  @Patch(':id')
  editar(@Param('id') id: string, @Body() dto: any) {
    return this.anuncios.editar(+id, dto);
  }

  // 👩‍💼 RRHH elimina anuncio
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('RRHH')
  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.anuncios.eliminar(+id);
  }
}
