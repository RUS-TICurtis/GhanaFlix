import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  LocalFfmpegR2Provider,
  YouTubeEmbedProvider,
} from '../media/media-provider.interface';

export interface CatalogSeed {
  id: string;
  slug: string;
  title: string;
  provider: 'local_r2' | 'youtube_embed';
  sourceKeyOrUrl: string;
  accessTier: 'free' | 'subscription' | 'early_access_rental';
  allowedCountries: string[];
  allowDownload: boolean;
}

@Injectable()
export class StreamingService {
  private readonly r2 = new LocalFfmpegR2Provider();
  private readonly yt = new YouTubeEmbedProvider();

  private readonly catalog: CatalogSeed[] = [
    {
      id: 'm1',
      slug: 'the-gold-coast-heir',
      title: 'The Gold Coast Heir',
      provider: 'local_r2',
      sourceKeyOrUrl: 'movies/the-gold-coast-heir',
      accessTier: 'early_access_rental',
      allowedCountries: ['GH', 'NG', 'GB', 'US'],
      allowDownload: true,
    },
    {
      id: 'm2',
      slug: 'accra-nights',
      title: 'Accra Nights',
      provider: 'local_r2',
      sourceKeyOrUrl: 'movies/accra-nights',
      accessTier: 'subscription',
      allowedCountries: ['GH', 'NG'],
      allowDownload: true,
    },
    {
      id: 'm4',
      slug: 'lagos-express',
      title: 'Lagos Express',
      provider: 'youtube_embed',
      sourceKeyOrUrl: 'dQw4w9WgXcQ',
      accessTier: 'free',
      allowedCountries: ['*'],
      allowDownload: false,
    },
  ];

  listCatalog() {
    return this.catalog;
  }

  getMovie(slug: string) {
    const movie = this.catalog.find((m) => m.slug === slug);
    if (!movie) throw new NotFoundException(`Catalog movie not found: ${slug}`);
    return movie;
  }

  async authorizePlayback(slug: string, countryCode: string) {
    const movie = this.getMovie(slug);
    const country = countryCode.toUpperCase();
    const allowed =
      movie.allowedCountries.includes('*') ||
      movie.allowedCountries.includes(country);

    if (!allowed) {
      throw new ForbiddenException(
        `This title is not available in ${country}. Allowed: ${movie.allowedCountries.join(', ')}`,
      );
    }

    const provider = movie.provider === 'youtube_embed' ? this.yt : this.r2;
    const manifest = await provider.getPlaybackManifest({
      assetId: movie.id,
      sourceKeyOrUrl: movie.sourceKeyOrUrl,
      expiresInSec: 3600,
    });

    return {
      movie: movie.title,
      accessTier: movie.accessTier,
      allowDownload: movie.allowDownload,
      country,
      manifest,
    };
  }
}
