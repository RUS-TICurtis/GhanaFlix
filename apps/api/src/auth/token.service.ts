import { Injectable, UnauthorizedException } from '@nestjs/common';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export interface AccessTokenPayload {
  sub: string;
  email: string;
  role: string;
  countryCode: string;
  exp: number;
}

@Injectable()
export class TokenService {
  private readonly accessSecret =
    process.env.JWT_ACCESS_SECRET ?? 'ghanaflix-dev-access-secret-change-in-prod';
  private readonly accessTtlSec = Number(process.env.JWT_ACCESS_TTL_SECONDS ?? 900);

  signAccessToken(payload: Omit<AccessTokenPayload, 'exp'>): string {
    const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString(
      'base64url',
    );
    const body = Buffer.from(
      JSON.stringify({
        ...payload,
        exp: Math.floor(Date.now() / 1000) + this.accessTtlSec,
      }),
    ).toString('base64url');
    const sig = this.sign(`${header}.${body}`);
    return `${header}.${body}.${sig}`;
  }

  verifyAccessToken(token: string): AccessTokenPayload {
    const parts = token.split('.');
    if (parts.length !== 3) {
      throw new UnauthorizedException('Invalid access token format');
    }
    const [header, body, sig] = parts;
    const expected = Buffer.from(this.sign(`${header}.${body}`));
    const actual = Buffer.from(sig);
    if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
      throw new UnauthorizedException('Invalid access token signature');
    }
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as AccessTokenPayload;
    if (payload.exp < Math.floor(Date.now() / 1000)) {
      throw new UnauthorizedException('Access token expired');
    }
    return payload;
  }

  generateRefreshToken(): { raw: string; hash: string } {
    const raw = `gf_rt_${randomBytes(32).toString('hex')}`;
    return { raw, hash: this.hashToken(raw) };
  }

  hashToken(raw: string): string {
    return createHash('sha256').update(raw).digest('hex');
  }

  private sign(input: string): string {
    return createHmac('sha256', this.accessSecret).update(input).digest('base64url');
  }
}
