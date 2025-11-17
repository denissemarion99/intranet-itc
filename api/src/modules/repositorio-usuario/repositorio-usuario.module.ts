import { Module } from '@nestjs/common';
import { RepositorioUsuarioController } from './repositorio-usuario.controller';
import { RepositorioUsuarioService } from './repositorio-usuario.service';
import { PrismaService } from '../../prisma.service';

@Module({
  controllers: [RepositorioUsuarioController],
  providers: [RepositorioUsuarioService, PrismaService],
})
export class RepositorioUsuarioModule {}
