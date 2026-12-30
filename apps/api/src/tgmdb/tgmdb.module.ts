import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { TgmdbController } from './tgmdb.controller';
import { TgmdbService } from './tgmdb.service';

@Module({
  imports: [AuthModule],
  controllers: [TgmdbController],
  providers: [TgmdbService],
  exports: [TgmdbService],
})
export class TgmdbModule {}
