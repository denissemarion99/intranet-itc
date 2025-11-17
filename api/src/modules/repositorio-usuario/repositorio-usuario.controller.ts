import { Controller, Get, Post, Delete, Param, Body, Req, UseGuards } from '@nestjs/common';
import { RepositorioUsuarioService } from './repositorio-usuario.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('repositorio')
export class RepositorioUsuarioController {
  constructor(private readonly repoService: RepositorioUsuarioService) {}

  // 👩‍💼 RRHH ve todos
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('RRHH')
  @Get('todos')
  listarTodos() {
    return this.repoService.listarTodos();
  }

  // 👩‍💻 Usuario ve solo los suyos
  @UseGuards(JwtAuthGuard)
  @Get('mio')
  listarPropio(@Req() req: any) {
    return this.repoService.listarPorUsuario(req.user.userId);
  }

  // 👩‍💻 Usuario sube archivo
  @UseGuards(JwtAuthGuard)
  @Post('subir')
  subirArchivo(@Req() req: any, @Body() body: any) {
    return this.repoService.subirArchivo(req.user.userId, body);
  }

  // 👩‍💻 Usuario elimina propio / 👩‍💼 RRHH cualquier archivo
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  eliminarArchivo(@Req() req: any, @Param('id') id: number) {
    return this.repoService.eliminarArchivo(req.user.userId, +id, req.user.roles);
  }
}
