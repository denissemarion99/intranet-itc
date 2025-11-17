import { Controller, Get, Post, Patch, Param, Body, Req, UseGuards } from '@nestjs/common';
import { SugerenciaReclamoService } from './sugerencia-reclamo.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('reclamos')
export class SugerenciaReclamoController {
  constructor(private readonly srv: SugerenciaReclamoService) {}

  // 👩‍💻 Usuario crea reclamo o sugerencia
  @UseGuards(JwtAuthGuard)
  @Post('crear')
  crear(@Req() req: any, @Body() dto: any) {
    return this.srv.crear(req.user.userId, dto);
  }

  // 👩‍💻 Usuario ve solo los suyos
  @UseGuards(JwtAuthGuard)
  @Get('mis-reclamos')
  misReclamos(@Req() req: any) {
    return this.srv.listarPorUsuario(req.user.userId);
  }

  // 👩‍💼 RRHH ve todos
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('RRHH')
  @Get('todos')
  listarTodos() {
    return this.srv.listarTodos();
  }

  // 👩‍💼 RRHH responde
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('RRHH')
  @Patch(':id/responder')
  responder(@Param('id') id: string, @Body() dto: any) {
    return this.srv.responder(+id, dto);
  }
}
