export interface ReviewMovieItem {
  id: string;
  title: string;
  studioName: string;
  studioVerified: boolean;
  thumbnailUrl: string;
  sourceType: 'R2 HLS 1080p' | 'R2 HLS 720p' | 'YouTube Embed';
  territory: string;
  accessTier: 'Early Access' | 'Subscription' | 'Free';
  status: 'in_review' | 'ready' | 'approved' | 'rejected';
  submittedAt: string;
}

export interface StudioApplication {
  id: string;
  name: string;
  country: string;
  type: 'Production Company' | 'Distributor';
  submittedAt: string;
  docsCount: number;
  status: 'pending' | 'verified' | 'rejected';
}

export interface TgmdbSubmissionItem {
  id: string;
  entityType: 'Title' | 'Person' | 'Credit' | 'Company';
  targetName: string;
  action: 'Create' | 'Update' | 'Merge';
  summary: string;
  submittedBy: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface CreatorAccount {
  id: string;
  username: string;
  handle: string;
  role: 'USER' | 'CREATOR' | 'PRODUCTION_COMPANY';
  uploadsEnabled: boolean;
  clipsCount: number;
}

export interface ApiKeyItem {
  id: string;
  name: string;
  prefix: string;
  scopes: string[];
  rateLimitRpm: number;
  lastUsed: string;
  isActive: boolean;
}

export const INITIAL_REVIEW_MOVIES: ReviewMovieItem[] = [
  {
    id: 'rv-1',
    title: 'The Gold Coast Heir',
    studioName: 'Accra Filmworks',
    studioVerified: true,
    thumbnailUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=80',
    sourceType: 'R2 HLS 1080p',
    territory: 'GH, NG, GB, US',
    accessTier: 'Early Access',
    status: 'ready',
    submittedAt: '2h ago',
  },
  {
    id: 'rv-2',
    title: 'Lagos Express (Official)',
    studioName: 'Mainland Cinema NG',
    studioVerified: true,
    thumbnailUrl: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&q=80',
    sourceType: 'YouTube Embed',
    territory: 'Global (*)',
    accessTier: 'Free',
    status: 'in_review',
    submittedAt: '5h ago',
  },
  {
    id: 'rv-3',
    title: 'Cape Coast Tide',
    studioName: 'Central Coast Cinema',
    studioVerified: true,
    thumbnailUrl: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&q=80',
    sourceType: 'R2 HLS 720p',
    territory: 'GH, NG',
    accessTier: 'Subscription',
    status: 'in_review',
    submittedAt: '1d ago',
  },
  {
    id: 'rv-4',
    title: 'Island Syndicate (Official)',
    studioName: 'Eko Reel Productions',
    studioVerified: false,
    thumbnailUrl: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&q=80',
    sourceType: 'YouTube Embed',
    territory: 'Global (*)',
    accessTier: 'Free',
    status: 'in_review',
    submittedAt: '2d ago',
  },
];

export const INITIAL_STUDIOS: StudioApplication[] = [
  {
    id: 'st-1',
    name: 'Oseikrom Pictures',
    country: 'GH',
    type: 'Production Company',
    submittedAt: '3h ago',
    docsCount: 3,
    status: 'pending',
  },
  {
    id: 'st-2',
    name: 'Eko Reel Productions',
    country: 'NG',
    type: 'Distributor',
    submittedAt: '1d ago',
    docsCount: 2,
    status: 'pending',
  },
  {
    id: 'st-3',
    name: 'Accra Filmworks',
    country: 'GH',
    type: 'Production Company',
    submittedAt: '5d ago',
    docsCount: 4,
    status: 'verified',
  },
];

export const INITIAL_TGMDB_SUBMISSIONS: TgmdbSubmissionItem[] = [
  {
    id: 'tg-1',
    entityType: 'Credit',
    targetName: 'The Gold Coast Heir',
    action: 'Create',
    summary: 'Add Efe Asante as Director of Photography',
    submittedBy: '@cinema_archivist',
    submittedAt: '1h ago',
    status: 'pending',
  },
  {
    id: 'tg-2',
    entityType: 'Person',
    targetName: 'Abena Osei',
    action: 'Update',
    summary: 'Update biography and add Screenwriter department',
    submittedBy: '@kwame_edits',
    submittedAt: '4h ago',
    status: 'pending',
  },
  {
    id: 'tg-3',
    entityType: 'Title',
    targetName: 'Kumasi Hustle (2021)',
    action: 'Update',
    summary: 'Correct runtime from 90m to 94m and add Twi language tag',
    submittedBy: '@ghfilm_fan',
    submittedAt: '1d ago',
    status: 'pending',
  },
];

export const INITIAL_CREATORS: CreatorAccount[] = [
  { id: 'cr-1', username: 'Accra Filmworks', handle: '@accrafilmworks', role: 'PRODUCTION_COMPANY', uploadsEnabled: true, clipsCount: 18 },
  { id: 'cr-2', username: 'Osei Comedy Lab', handle: '@kumasi_skits', role: 'CREATOR', uploadsEnabled: true, clipsCount: 42 },
  { id: 'cr-3', username: 'Lagos Cinema Club', handle: '@lagoscinemaclub', role: 'USER', uploadsEnabled: false, clipsCount: 0 },
  { id: 'cr-4', username: 'Takoradi Film Reviews', handle: '@tkd_reviews', role: 'USER', uploadsEnabled: false, clipsCount: 0 },
];

export const INITIAL_API_KEYS: ApiKeyItem[] = [
  {
    id: 'ak-1',
    name: 'GhanaCinema Mobile Directory',
    prefix: 'tgmdb_live_9f2a',
    scopes: ['titles:read', 'people:read', 'credits:read'],
    rateLimitRpm: 120,
    lastUsed: '4 mins ago',
    isActive: true,
  },
  {
    id: 'ak-2',
    name: 'WestAfrica Film Blog Widget',
    prefix: 'tgmdb_live_4c1d',
    scopes: ['titles:read'],
    rateLimitRpm: 60,
    lastUsed: '2 hours ago',
    isActive: true,
  },
];
