import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class SugerenciaReclamoService {
  constructor(private prisma: PrismaService) {}

  // 👩‍💻 Usuario crea reclamo o sugerencia
  async crear(usuarioId: number, dto: any) {
    return this.prisma.sugerenciaReclamo.create({
      data: {
        tipo: dto.tipo,
        titulo: dto.titulo,
        descripcion: dto.descripcion,
        usuario_id: usuarioId,
      },
    });
  }

  // 👩‍💻 Usuario ve solo los suyos
  async listarPorUsuario(usuarioId: number) {
    return this.prisma.sugerenciaReclamo.findMany({
      where: { usuario_id: usuarioId },
    });
  }

  // 👩‍💼 RRHH ve todos
  async listarTodos() {
    return this.prisma.sugerenciaReclamo.findMany({
      include: { Usuario: { select: { nombre: true, email: true } } },
    });
  }

  // 👩‍💼 RRHH responde o cambia estado
  async responder(id: number, dto: any) {
    return this.prisma.sugerenciaReclamo.update({
      where: { id },
      data: {
        respuesta: dto.respuesta,
        estado: dto.estado ?? 'RESPONDIDO',
        fecha_respuesta: new Date(),
      },
    });
  }
}
