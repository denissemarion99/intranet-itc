import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class NoticiaService {
  constructor(private prisma: PrismaService) {}

  listar() {
    return this.prisma.noticia.findMany({ orderBy: { fecha_publicacion: 'desc' } });
  }

  detalle(id: number) {
    return this.prisma.noticia.findUnique({ where: { id } });
  }

  crear(dto: any) {
    return this.prisma.noticia.create({
      data: {
        titulo: dto.titulo,
        contenido: dto.contenido,
        autor_id: dto.autor_id ?? null,
        visible: dto.visible ?? true,
      },
    });
  }

  editar(id: number, dto: any) {
    return this.prisma.noticia.update({
      where: { id },
      data: { titulo: dto.titulo, contenido: dto.contenido, visible: dto.visible },
    });
  }

  eliminar(id: number) {
    return this.prisma.noticia.delete({ where: { id } });
  }
}
