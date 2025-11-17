import { Module } from '@nestjs/common';
import { SugerenciaReclamoController } from './sugerencia-reclamo.controller';
import { SugerenciaReclamoService } from './sugerencia-reclamo.service';
import { PrismaService } from '../../prisma.service';

@Module({
  controllers: [SugerenciaReclamoController],
  providers: [SugerenciaReclamoService, PrismaService],
})
export class SugerenciaReclamoModule {}
