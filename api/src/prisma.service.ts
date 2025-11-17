import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  ResetToken: any;
  async onModuleInit() {
    await this.$connect();
    console.log('✅ Conectado a PostgreSQL con Prisma');
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}
