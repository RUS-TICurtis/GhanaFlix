import {
  boolean,
  char,
  integer,
  jsonb,
  pgSchema,
  primaryKey,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

export const authSchema = pgSchema('auth');

export const userRoleEnum = authSchema.enum('user_role', [
  'USER',
  'CREATOR',
  'PRODUCTION_COMPANY',
  'MODERATOR',
  'ADMIN',
]);

export const userStatusEnum = authSchema.enum('user_status', ['active', 'suspended']);

export const orgTypeEnum = authSchema.enum('org_type', ['production_company', 'distributor']);

export const verificationStatusEnum = authSchema.enum('verification_status', [
  'pending',
  'verified',
  'rejected',
]);

export const orgRoleEnum = authSchema.enum('org_role', ['owner', 'manager', 'uploader']);

export const devicePlatformEnum = authSchema.enum('device_platform', [
  'web',
  'android',
  'ios',
  'desktop',
]);

export const users = authSchema.table('users', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: text('email').notNull().unique(),
  username: text('username').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  role: userRoleEnum('role').notNull().default('USER'),
  creatorUploadsEnabled: boolean('creator_uploads_enabled').notNull().default(false),
  countryCode: char('country_code', { length: 2 }).notNull().default('GH'),
  status: userStatusEnum('status').notNull().default('active'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const devices = authSchema.table('devices', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  deviceFingerprint: text('device_fingerprint').notNull(),
  platform: devicePlatformEnum('platform').notNull().default('web'),
  name: text('name').notNull(),
  lastActiveAt: timestamp('last_active_at', { withTimezone: true }).defaultNow().notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const refreshTokens = authSchema.table('refresh_tokens', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  deviceId: uuid('device_id').references(() => devices.id, { onDelete: 'set null' }),
  tokenHash: text('token_hash').notNull().unique(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
  revokedAt: timestamp('revoked_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const organizations = authSchema.table('organizations', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  type: orgTypeEnum('type').notNull().default('production_company'),
  countryCode: char('country_code', { length: 2 }).notNull().default('GH'),
  verificationStatus: verificationStatusEnum('verification_status')
    .notNull()
    .default('pending'),
  verificationDocsJson: jsonb('verification_docs_json').$type<string[]>().default([]),
  verifiedBy: uuid('verified_by').references(() => users.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const organizationMembers = authSchema.table(
  'organization_members',
  {
    orgId: uuid('org_id')
      .notNull()
      .references(() => organizations.id, { onDelete: 'cascade' }),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    orgRole: orgRoleEnum('org_role').notNull().default('uploader'),
  },
  (table) => [primaryKey({ columns: [table.orgId, table.userId] })],
);

export const apiKeys = authSchema.table('api_keys', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  name: text('name').notNull(),
  keyPrefix: text('key_prefix').notNull(),
  keyHash: text('key_hash').notNull().unique(),
  scopes: text('scopes').array().notNull().default([]),
  rateLimitRpm: integer('rate_limit_rpm').notNull().default(60),
  isActive: boolean('is_active').notNull().default(true),
  lastUsedAt: timestamp('last_used_at', { withTimezone: true }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});
