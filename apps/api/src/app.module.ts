import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { HealthModule } from './health/health.module';
import { StreamingModule } from './streaming/streaming.module';
import { TgmdbModule } from './tgmdb/tgmdb.module';

@Module({
  imports: [HealthModule, AuthModule, TgmdbModule, StreamingModule],
})
export class AppModule {}
