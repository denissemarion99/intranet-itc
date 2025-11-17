import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';

@Injectable()
export class RepositorioUsuarioService {
  constructor(private prisma: PrismaService) {}

  // 👩‍💼 RRHH ve todos los repositorios
  async listarTodos() {
    return this.prisma.repositorioUsuario.findMany({
      include: { Usuario: { select: { id: true, nombre: true, email: true } } },
    });
  }

  // 👩‍💻 Usuario ve solo su propio repositorio
  async listarPorUsuario(usuarioId: number) {
    return this.prisma.repositorioUsuario.findMany({
      where: { usuario_id: usuarioId },
    });
  }

  // 👩‍💻 Usuario sube archivo
  async subirArchivo(usuarioId: number, data: any) {
    return this.prisma.repositorioUsuario.create({
      data: {
        usuario_id: usuarioId,
        titulo: data.titulo,
        descripcion: data.descripcion ?? '',
        ruta_archivo: data.ruta_archivo,
        tipo_mime: data.tipo_mime,
        tamano_bytes: data.tamano_bytes,
        extension: data.extension,
      },
    });
  }

  // 👩‍💻 Usuario elimina archivo propio / 👩‍💼 RRHH cualquier archivo
  async eliminarArchivo(usuarioId: number, archivoId: number, roles: string[]) {
    const archivo = await this.prisma.repositorioUsuario.findUnique({
      where: { id: archivoId },
    });
    if (!archivo) throw new ForbiddenException('Archivo no encontrado');

    const esAdmin = roles.includes('RRHH');
    const esPropietario = archivo.usuario_id === usuarioId;

    if (!esAdmin && !esPropietario) {
      throw new ForbiddenException('No autorizado para eliminar este archivo');
    }

    await this.prisma.repositorioUsuario.delete({ where: { id: archivoId } });
    return { message: 'Archivo eliminado correctamente' };
  }
}
