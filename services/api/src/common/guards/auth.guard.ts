import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '../auth/jwt.service.js';

export interface AuthUser {
  id: string;
  email: string;
  roles: string[];
}

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];
    if (!authHeader) {
      throw new UnauthorizedException('Missing Authorization header');
    }

    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (!token) {
      throw new UnauthorizedException('Invalid Bearer token');
    }

    const verified = JwtService.verifyToken(token);
    if (!verified) {
      throw new UnauthorizedException('Invalid or expired JWT token');
    }

    const user: AuthUser = {
      id: verified.sub,
      email: verified.email,
      roles: [verified.role || 'USER'],
    };

    request.user = user;
    return true;
  }
}
