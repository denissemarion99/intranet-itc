import { Controller, Post, Body, Get, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // ⬅ LOGIN NORMAL
  @Post('login')
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto.email, dto.password);
  }

  // ⬅ RUTA PARA OBTENER EL USUARIO ACTUAL
  // El frontend la usa para NO PERDER SESIÓN al entrar a dashboard
  @UseGuards(JwtAuthGuard)
  @Get('me')
  async me(@Req() req) {
    return req.user; // viene desde JwtStrategy.validate()
  }
}
