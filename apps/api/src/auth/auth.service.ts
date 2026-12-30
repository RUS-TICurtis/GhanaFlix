import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { PasswordService } from './password.service';
import { TokenService } from './token.service';

export interface StoredUser {
  id: string;
  email: string;
  username: string;
  passwordHash: string;
  role: 'USER' | 'CREATOR' | 'PRODUCTION_COMPANY' | 'MODERATOR' | 'ADMIN';
  creatorUploadsEnabled: boolean;
  countryCode: string;
}

@Injectable()
export class AuthService {
  private readonly users = new Map<string, StoredUser>();
  private readonly refreshHashes = new Map<string, string>(); // tokenHash -> userId

  constructor(
    private readonly passwords: PasswordService,
    private readonly tokens: TokenService,
  ) {}

  register(input: {
    email: string;
    username: string;
    password: string;
    countryCode?: string;
  }) {
    const email = input.email.trim().toLowerCase();
    for (const u of this.users.values()) {
      if (u.email === email) {
        throw new ConflictException('Email already registered');
      }
    }
    const user: StoredUser = {
      id: randomUUID(),
      email,
      username: input.username.trim(),
      passwordHash: this.passwords.hash(input.password),
      role: 'USER',
      creatorUploadsEnabled: false,
      countryCode: (input.countryCode ?? 'GH').toUpperCase(),
    };
    this.users.set(user.id, user);
    return this.issueSession(user);
  }

  login(input: { email: string; password: string }) {
    const email = input.email.trim().toLowerCase();
    const user = [...this.users.values()].find((u) => u.email === email);
    if (!user || !this.passwords.verify(input.password, user.passwordHash)) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.issueSession(user);
  }

  refresh(refreshToken: string) {
    const hash = this.tokens.hashToken(refreshToken);
    const userId = this.refreshHashes.get(hash);
    if (!userId) {
      throw new UnauthorizedException('Invalid or revoked refresh token');
    }
    const user = this.users.get(userId);
    if (!user) {
      throw new UnauthorizedException('User no longer exists');
    }
    // Rotate refresh token
    this.refreshHashes.delete(hash);
    return this.issueSession(user);
  }

  logout(refreshToken: string) {
    const hash = this.tokens.hashToken(refreshToken);
    this.refreshHashes.delete(hash);
    return { loggedOut: true };
  }

  getProfile(userId: string) {
    const user = this.users.get(userId);
    if (!user) throw new UnauthorizedException('User not found');
    const { passwordHash: _, ...safe } = user;
    return safe;
  }

  private issueSession(user: StoredUser) {
    const accessToken = this.tokens.signAccessToken({
      sub: user.id,
      email: user.email,
      role: user.role,
      countryCode: user.countryCode,
    });
    const refresh = this.tokens.generateRefreshToken();
    this.refreshHashes.set(refresh.hash, user.id);
    const { passwordHash: _, ...safeUser } = user;
    return {
      user: safeUser,
      accessToken,
      refreshToken: refresh.raw,
    };
  }
}
