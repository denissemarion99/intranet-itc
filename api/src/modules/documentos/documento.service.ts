import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class DocumentoService {
  constructor(private prisma: PrismaService) {}

  listar() { return this.prisma.documento.findMany({ orderBy: { fecha_subida: 'desc' } }); }

  descargar(id: number) { return this.prisma.documento.findUnique({ where: { id } }); }

  subir(dto: any) {
    return this.prisma.documento.create({
      data: {
        titulo: dto.titulo,
        descripcion: dto.descripcion ?? null,
        ruta_archivo: dto.ruta_archivo,
        categoria: dto.categoria ?? null,
        autor_id: dto.autor_id ?? null,
        visible: dto.visible ?? true,
      },
    });
  }

  editar(id: number, dto: any) {
    return this.prisma.documento.update({
      where: { id },
      data: { titulo: dto.titulo, descripcion: dto.descripcion, visible: dto.visible },
    });
  }

  eliminar(id: number) { return this.prisma.documento.delete({ where: { id } }); }
}
