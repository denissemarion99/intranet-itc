import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
// Importa los módulos desde la carpeta modules
import { NoticiaModule } from './modules/noticia/noticia.module';
import { AnuncioModule } from './modules/anuncio/anuncio.module';
import { DocumentoModule } from './modules/documentos/documento.module';
import { RepositorioUsuarioModule } from './modules/repositorio-usuario/repositorio-usuario.module';
import { SugerenciaReclamoModule } from './modules/sugerencia-reclamo/sugerencia-reclamo.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    AuthModule,
    NoticiaModule,  
    AnuncioModule, 
    DocumentoModule,
    RepositorioUsuarioModule,
    SugerenciaReclamoModule,
  ],

  controllers: [],
  providers: [PrismaService],
})
export class AppModule {}
