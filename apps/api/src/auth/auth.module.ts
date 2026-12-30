import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { JwtAuthGuard, TgmdbApiKeyGuard } from './auth.guards';
import { AuthService } from './auth.service';
import { PasswordService } from './password.service';
import { TokenService } from './token.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService, PasswordService, TokenService, JwtAuthGuard, TgmdbApiKeyGuard],
  exports: [TokenService, JwtAuthGuard, TgmdbApiKeyGuard],
})
export class AuthModule {}
