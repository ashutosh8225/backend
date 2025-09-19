import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import jwt from 'jsonwebtoken';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('admin-login')
  async adminLogin(@Body() body: { username: string; password: string }) {
    const result = await this.authService.validateAdmin(body.username, body.password);
    if (!result) throw new UnauthorizedException('Invalid credentials or not an active admin');
    if ('error' in result) {
      throw new UnauthorizedException(result.message);
    }
    // Generate JWT token
    const SECRET_KEY = process.env.JWT_SECRET || 'your_jwt_secret';
    const token = jwt.sign(
      {
        id: result.id,
        username: result.username,
        email: result.email,
        role: result.role,
      },
      SECRET_KEY,
      { expiresIn: '1h' }
    );
    return {
      message: 'Login successful',
      user: { id: result.id, username: result.username, email: result.email, role: result.role },
      token,
    };
  }
}
