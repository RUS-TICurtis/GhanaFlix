import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { TokenService } from './token.service';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly tokens: TokenService) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<{
      headers: Record<string, string | undefined>;
      user?: unknown;
    }>();
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing Bearer token');
    }
    req.user = this.tokens.verifyAccessToken(header.slice(7));
    return true;
  }
}

@Injectable()
export class TgmdbApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<{
      headers: Record<string, string | undefined>;
    }>();
    const apiKey = req.headers['x-tgmdb-api-key'];
    // Allow unauthenticated public read in local dev; enforce key lookup once DB is wired.
    if (!apiKey) {
      return process.env.NODE_ENV !== 'production';
    }
    return apiKey.startsWith('tgmdb_');
  }
}
