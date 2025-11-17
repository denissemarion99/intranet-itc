import { Module } from '@nestjs/common';
import { NoticiaController } from './noticia.controller';
import { NoticiaService } from './noticia.service';
import { PrismaService } from '../../prisma.service';

@Module({
  controllers: [NoticiaController],
  providers: [NoticiaService, PrismaService],
})
export class NoticiaModule {}
