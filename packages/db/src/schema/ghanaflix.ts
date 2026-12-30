import {
  boolean,
  index,
  integer,
  jsonb,
  pgSchema,
  primaryKey,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import { devices, organizations, users } from './auth';
import { titles } from './tgmdb';

export const ghanaflixSchema = pgSchema('ghanaflix');

export const catalogCategoryEnum = ghanaflixSchema.enum('catalog_category', [
  'movie',
  'short_film',
  'skit',
  'parody',
  'trailer',
  'bts',
]);

export const acquisitionTypeEnum = ghanaflixSchema.enum('acquisition_type', [
  'licensed',
  'partner',
  'independent',
  'youtube_embed',
]);

export const publishStatusEnum = ghanaflixSchema.enum('publish_status', [
  'draft',
  'in_review',
  'approved',
  'published',
  'archived',
  'takedown',
]);

export const mediaProviderEnum = ghanaflixSchema.enum('media_provider', [
  'local_r2',
  'youtube_embed',
  'bunny_stream',
  'cloudflare_stream',
]);

export const processingStatusEnum = ghanaflixSchema.enum('processing_status', [
  'pending',
  'encoding',
  'ready',
  'failed',
]);

export const accessTierEnum = ghanaflixSchema.enum('access_tier', [
  'free',
  'subscription',
  'early_access_rental',
]);

export const entitlementTypeEnum = ghanaflixSchema.enum('entitlement_type', [
  'subscription',
  'rental',
  'early_access',
  'admin_grant',
]);

export const entitlementStatusEnum = ghanaflixSchema.enum('entitlement_status', [
  'active',
  'expired',
  'revoked',
]);

export const creatorPostTypeEnum = ghanaflixSchema.enum('creator_post_type', [
  'skit',
  'review',
  'reaction',
  'trailer',
  'bts',
  'clip',
]);

export const moderationStatusEnum = ghanaflixSchema.enum('moderation_status', [
  'pending',
  'approved',
  'rejected',
]);

export const engagementTypeEnum = ghanaflixSchema.enum('engagement_type', [
  'like',
  'save',
  'share',
]);

export const catalogItems = ghanaflixSchema.table('catalog_items', {
  id: uuid('id').defaultRandom().primaryKey(),
  tgmdbTitleId: uuid('tgmdb_title_id').references(() => titles.id, { onDelete: 'set null' }),
  organizationId: uuid('organization_id').references(() => organizations.id, {
    onDelete: 'set null',
  }),
  uploadedBy: uuid('uploaded_by')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  category: catalogCategoryEnum('category').notNull().default('movie'),
  acquisitionType: acquisitionTypeEnum('acquisition_type').notNull().default('independent'),
  publishStatus: publishStatusEnum('publish_status').notNull().default('draft'),
  isDownloadable: boolean('is_downloadable').notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const mediaAssets = ghanaflixSchema.table('media_assets', {
  id: uuid('id').defaultRandom().primaryKey(),
  catalogItemId: uuid('catalog_item_id')
    .notNull()
    .references(() => catalogItems.id, { onDelete: 'cascade' }),
  provider: mediaProviderEnum('provider').notNull().default('local_r2'),
  sourceKeyOrUrl: text('source_key_or_url').notNull(),
  hlsManifestUrl: text('hls_manifest_url'),
  availableQualities: integer('available_qualities').array().notNull().default([]),
  durationSeconds: integer('duration_seconds'),
  processingStatus: processingStatusEnum('processing_status').notNull().default('pending'),
  metadataJson: jsonb('metadata_json').$type<Record<string, unknown>>().default({}),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const territoryRights = ghanaflixSchema.table(
  'territory_rights',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    catalogItemId: uuid('catalog_item_id')
      .notNull()
      .references(() => catalogItems.id, { onDelete: 'cascade' }),
    countryCodes: text('country_codes').array().notNull().default(['*']),
    allowStreaming: boolean('allow_streaming').notNull().default(true),
    allowDownload: boolean('allow_download').notNull().default(false),
    accessTier: accessTierEnum('access_tier').notNull().default('free'),
    isExclusive: boolean('is_exclusive').notNull().default(false),
    startsAt: timestamp('starts_at', { withTimezone: true }).defaultNow().notNull(),
    endsAt: timestamp('ends_at', { withTimezone: true }),
  },
  (table) => [
    index('idx_territory_rights_window').on(
      table.catalogItemId,
      table.startsAt,
      table.endsAt,
    ),
  ],
);

export const entitlements = ghanaflixSchema.table(
  'entitlements',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    entitlementType: entitlementTypeEnum('entitlement_type').notNull(),
    catalogItemId: uuid('catalog_item_id').references(() => catalogItems.id, {
      onDelete: 'cascade',
    }),
    grantedBy: uuid('granted_by').references(() => users.id, { onDelete: 'set null' }),
    startsAt: timestamp('starts_at', { withTimezone: true }).defaultNow().notNull(),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    status: entitlementStatusEnum('status').notNull().default('active'),
  },
  (table) => [
    index('idx_entitlements_user_status').on(table.userId, table.status, table.expiresAt),
  ],
);

export const offlineLeases = ghanaflixSchema.table('offline_leases', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  deviceId: uuid('device_id')
    .notNull()
    .references(() => devices.id, { onDelete: 'cascade' }),
  catalogItemId: uuid('catalog_item_id')
    .notNull()
    .references(() => catalogItems.id, { onDelete: 'cascade' }),
  quality: integer('quality').notNull().default(720),
  encryptionKeyRef: text('encryption_key_ref').notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  revokedAt: timestamp('revoked_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const creatorPosts = ghanaflixSchema.table('creator_posts', {
  id: uuid('id').defaultRandom().primaryKey(),
  creatorId: uuid('creator_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  catalogItemId: uuid('catalog_item_id').references(() => catalogItems.id, {
    onDelete: 'set null',
  }),
  relatedTgmdbTitleId: uuid('related_tgmdb_title_id').references(() => titles.id, {
    onDelete: 'set null',
  }),
  caption: text('caption').notNull(),
  postType: creatorPostTypeEnum('post_type').notNull(),
  durationSeconds: integer('duration_seconds').notNull(),
  moderationStatus: moderationStatusEnum('moderation_status').notNull().default('pending'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const creatorEngagements = ghanaflixSchema.table(
  'creator_engagements',
  {
    postId: uuid('post_id')
      .notNull()
      .references(() => creatorPosts.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    type: engagementTypeEnum('type').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [primaryKey({ columns: [table.postId, table.userId, table.type] })],
);

export const watchHistory = ghanaflixSchema.table(
  'watch_history',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    catalogItemId: uuid('catalog_item_id')
      .notNull()
      .references(() => catalogItems.id, { onDelete: 'cascade' }),
    progressSeconds: integer('progress_seconds').notNull().default(0),
    completed: boolean('completed').notNull().default(false),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [primaryKey({ columns: [table.userId, table.catalogItemId] })],
);
