import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { I18nService } from '@nestjs/i18n';
import { Request } from 'express';
import { IS_PUBLIC_KEY } from '@/decorator/public.decorator';
import { WITH_NOTIFICATIONS_KEY } from '@/decorator/notifications.decorator';
import { UsersService } from '@/users/users.service';

interface AuthToken {
  sub: string;
  iat: number;
  exp: number;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly usersService: UsersService,
    private readonly i18nService: I18nService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<Request>();
    const token = this.extractToken(request);

    if (!token)
      throw new UnauthorizedException(this.i18nService.t('auth.tokenNotFound'));

    const payload = await this.jwtService
      .verifyAsync<AuthToken>(token)
      .catch((error) => {
        throw new UnauthorizedException(error);
      });

    const withNotifications =
      this.reflector.getAllAndOverride<boolean>(WITH_NOTIFICATIONS_KEY, [
        context.getHandler(),
        context.getClass(),
      ]) || false;

    const user = await this.usersService.findOne(payload.sub, {
      withNotifications,
      withPassword: true,
    });

    request.user = user;

    return true;
  }

  private extractToken(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    if (type === 'Bearer' && token) return token;

    // only sse
    const queryToken = request.query.token;
    if (typeof queryToken === 'string') return queryToken;

    return undefined;
  }
}
