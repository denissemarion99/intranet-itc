import { Module } from '@nestjs/common';
import { AnuncioController } from './anuncio.controller';
import { AnuncioService } from './anuncio.service';
import { PrismaService } from '../../prisma.service';

@Module({
  controllers: [AnuncioController],
  providers: [AnuncioService, PrismaService],
})
export class AnuncioModule {}
