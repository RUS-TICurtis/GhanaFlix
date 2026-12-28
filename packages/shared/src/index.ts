export type AccessTier = 'free' | 'subscription' | 'early_access_rental';

export type AcquisitionType = 'licensed' | 'partner' | 'independent' | 'youtube_embed';

export type QualityLabel = '144p' | '240p' | '360p' | '480p' | '720p' | '1080p';

export type Department =
  | 'acting'
  | 'directing'
  | 'production'
  | 'writing'
  | 'camera'
  | 'sound'
  | 'editing';

export interface MovieCredit {
  personId: string;
  personSlug: string;
  name: string;
  avatarUrl: string;
  department: Department;
  role: string;
  characterName?: string;
}

export interface MovieItem {
  id: string;
  slug: string;
  title: string;
  year: number;
  runtimeMinutes: number;
  ratingAge: string;
  tgmdbRating: number;
  originCountry: 'GH' | 'NG' | 'KE' | 'ZA';
  genres: string[];
  languages: string[];
  synopsis: string;
  posterUrl: string;
  backdropUrl: string;
  accessTier: AccessTier;
  acquisitionType: AcquisitionType;
  studioName: string;
  studioVerified: boolean;
  availableCountries: string[];
  availableQualities: QualityLabel[];
  isOriginal?: boolean;
  isNew?: boolean;
  isDownloadable: boolean;
  progressPercent?: number;
  remainingLabel?: string;
  credits: MovieCredit[];
}

export interface TgmdbPerson {
  id: string;
  slug: string;
  fullName: string;
  nationality: 'GH' | 'NG' | 'KE' | 'ZA';
  born: string;
  profileImageUrl: string;
  primaryDepartments: Department[];
  biography: string;
  creditsCount: number;
  knownForSlugs: string[];
  filmography: Array<{
    year: number;
    title: string;
    movieSlug?: string;
    department: Department;
    role: string;
    isStreamable: boolean;
  }>;
}

export interface CreatorPost {
  id: string;
  handle: string;
  creatorName: string;
  verified: boolean;
  postType: 'trailer' | 'bts' | 'skit' | 'review';
  caption: string;
  videoPosterUrl: string;
  durationLabel: string;
  likes: string;
  comments: string;
  relatedMovieSlug: string;
  relatedMovieTitle: string;
}

export interface OfflineDownload {
  id: string;
  movieSlug: string;
  title: string;
  backdropUrl: string;
  quality: QualityLabel;
  sizeLabel: string;
  expiresInDays: number;
  status: 'ready' | 'downloading';
}

export interface UserProfile {
  id: string;
  name: string;
  avatarInitials: string;
  accentColor: string;
  isKids?: boolean;
}
