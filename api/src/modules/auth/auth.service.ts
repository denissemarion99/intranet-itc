import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async login(email: string, password: string) {

    const user = await this.prisma.usuario.findUnique({
      where: { email },
      include: {
        roles: {
          include: { rol: true }
        }
      }
    });

    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const passwordValid = await bcrypt.compare(password, user.hashContrasena);
    if (!passwordValid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    const roles = user.roles.map(r => r.rol.codigo);


    const payload = {
      sub: user.id,
      email: user.email,
      nombre: user.nombre,
      roles,                    
    };

    return {
      message: "Inicio de sesión exitoso",
      accessToken: this.jwt.sign(payload),
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        roles,
      }
    };
  }

}
