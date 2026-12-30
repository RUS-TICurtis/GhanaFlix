import { Controller, Get, Headers, Param } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { StreamingService } from './streaming.service';

@ApiTags('streaming')
@Controller('streaming')
export class StreamingController {
  constructor(private readonly streaming: StreamingService) {}

  @Get('catalog')
  listCatalog() {
    return this.streaming.listCatalog();
  }

  @Get('movies/:slug')
  getMovie(@Param('slug') slug: string) {
    return this.streaming.getMovie(slug);
  }

  @Get('movies/:slug/playback')
  authorizePlayback(
    @Param('slug') slug: string,
    @Headers('cf-ipcountry') countryHeader?: string,
  ) {
    return this.streaming.authorizePlayback(slug, countryHeader ?? 'GH');
  }
}
