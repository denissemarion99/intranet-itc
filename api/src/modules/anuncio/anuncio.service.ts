import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class AnuncioService {
  constructor(private prisma: PrismaService) {}

  // 👩‍💻 Usuarios ven todos los anuncios visibles
  async listar() {
    return this.prisma.anuncio.findMany({
      where: { visible: true },
      orderBy: { fecha_publicacion: 'desc' },
    });
  }

  // 👩‍💼 RRHH crea un anuncio
  async crear(usuarioId: number, dto: any) {
    return this.prisma.anuncio.create({
      data: {
        titulo: dto.titulo,
        mensaje: dto.mensaje,
        autor_id: usuarioId,
        fecha_publicacion: new Date(),
        fecha_expiracion: dto.fecha_expiracion || null,
      },
    });
  }

  // 👩‍💼 RRHH edita un anuncio
  async editar(id: number, dto: any) {
    return this.prisma.anuncio.update({
      where: { id },
      data: {
        titulo: dto.titulo,
        mensaje: dto.mensaje,
        fecha_expiracion: dto.fecha_expiracion,
        visible: dto.visible,
      },
    });
  }

  // 👩‍💼 RRHH elimina un anuncio
  async eliminar(id: number) {
    return this.prisma.anuncio.delete({ where: { id } });
  }

  // 👩‍💻 Detalle de un anuncio
  async detalle(id: number) {
    return this.prisma.anuncio.findUnique({ where: { id } });
  }
}
