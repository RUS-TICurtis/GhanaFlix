import { Controller, Get, Param, Query, UseGuards } from '@nestjs/common';
import { ApiHeader, ApiTags } from '@nestjs/swagger';
import { TgmdbApiKeyGuard } from '../auth/auth.guards';
import { TgmdbService } from './tgmdb.service';

@ApiTags('tgmdb')
@ApiHeader({
  name: 'x-tgmdb-api-key',
  required: false,
  description: 'Scoped TGMDB Public API key (required in production)',
})
@UseGuards(TgmdbApiKeyGuard)
@Controller('tgmdb')
export class TgmdbController {
  constructor(private readonly tgmdb: TgmdbService) {}

  @Get('titles')
  listTitles(@Query('country') country?: string) {
    return this.tgmdb.listTitles(country);
  }

  @Get('titles/:slug')
  getTitle(@Param('slug') slug: string) {
    return this.tgmdb.getTitleBySlug(slug);
  }

  @Get('people')
  listPeople(@Query('country') country?: string) {
    return this.tgmdb.listPeople(country);
  }

  @Get('people/:slug')
  getPerson(@Param('slug') slug: string) {
    return this.tgmdb.getPersonBySlug(slug);
  }

  @Get('search')
  search(@Query('q') q = '') {
    return this.tgmdb.search(q);
  }
}
