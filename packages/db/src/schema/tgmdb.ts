import {
  char,
  date,
  integer,
  jsonb,
  pgSchema,
  primaryKey,
  serial,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';
import { users } from './auth';

export const tgmdbSchema = pgSchema('tgmdb');

export const titleTypeEnum = tgmdbSchema.enum('title_type', [
  'movie',
  'short_film',
  'series',
  'skit',
  'documentary',
]);

export const titleStatusEnum = tgmdbSchema.enum('title_status', [
  'released',
  'upcoming',
  'in_production',
]);

export const departmentEnum = tgmdbSchema.enum('department', [
  'acting',
  'directing',
  'production',
  'writing',
  'camera',
  'sound',
  'editing',
]);

export const companyRoleEnum = tgmdbSchema.enum('company_role', [
  'production',
  'distribution',
  'co_production',
]);

export const submissionEntityEnum = tgmdbSchema.enum('submission_entity', [
  'title',
  'person',
  'credit',
  'company',
]);

export const submissionActionEnum = tgmdbSchema.enum('submission_action', [
  'create',
  'update',
  'merge',
]);

export const submissionStatusEnum = tgmdbSchema.enum('submission_status', [
  'pending',
  'approved',
  'rejected',
]);

export const titles = tgmdbSchema.table('titles', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: text('slug').notNull().unique(),
  title: text('title').notNull(),
  originalTitle: text('original_title'),
  titleType: titleTypeEnum('title_type').notNull().default('movie'),
  releaseDate: date('release_date'),
  runtimeMinutes: integer('runtime_minutes'),
  originCountry: char('origin_country', { length: 2 }).notNull().default('GH'),
  languages: text('languages').array().notNull().default([]),
  synopsis: text('synopsis'),
  posterUrl: text('poster_url'),
  backdropUrl: text('backdrop_url'),
  status: titleStatusEnum('status').notNull().default('released'),
  externalIds: jsonb('external_ids').$type<Record<string, string>>().default({}),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const people = tgmdbSchema.table('people', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: text('slug').notNull().unique(),
  fullName: text('full_name').notNull(),
  knownAs: text('known_as').array().notNull().default([]),
  biography: text('biography'),
  birthDate: date('birth_date'),
  deathDate: date('death_date'),
  nationality: char('nationality', { length: 2 }).notNull().default('GH'),
  profileImageUrl: text('profile_image_url'),
  primaryDepartments: text('primary_departments').array().notNull().default([]),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
});

export const credits = tgmdbSchema.table('credits', {
  id: uuid('id').defaultRandom().primaryKey(),
  titleId: uuid('title_id')
    .notNull()
    .references(() => titles.id, { onDelete: 'cascade' }),
  personId: uuid('person_id')
    .notNull()
    .references(() => people.id, { onDelete: 'cascade' }),
  department: departmentEnum('department').notNull(),
  roleName: text('role_name').notNull(),
  characterName: text('character_name'),
  billingOrder: integer('billing_order').notNull().default(0),
});

export const companies = tgmdbSchema.table('companies', {
  id: uuid('id').defaultRandom().primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
  countryCode: char('country_code', { length: 2 }).notNull().default('GH'),
  logoUrl: text('logo_url'),
  description: text('description'),
  linkedOrgId: uuid('linked_org_id'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});

export const titleCompanies = tgmdbSchema.table(
  'title_companies',
  {
    titleId: uuid('title_id')
      .notNull()
      .references(() => titles.id, { onDelete: 'cascade' }),
    companyId: uuid('company_id')
      .notNull()
      .references(() => companies.id, { onDelete: 'cascade' }),
    role: companyRoleEnum('role').notNull().default('production'),
  },
  (table) => [primaryKey({ columns: [table.titleId, table.companyId, table.role] })],
);

export const genres = tgmdbSchema.table('genres', {
  id: serial('id').primaryKey(),
  slug: text('slug').notNull().unique(),
  name: text('name').notNull(),
});

export const titleGenres = tgmdbSchema.table(
  'title_genres',
  {
    titleId: uuid('title_id')
      .notNull()
      .references(() => titles.id, { onDelete: 'cascade' }),
    genreId: integer('genre_id')
      .notNull()
      .references(() => genres.id, { onDelete: 'cascade' }),
  },
  (table) => [primaryKey({ columns: [table.titleId, table.genreId] })],
);

export const submissions = tgmdbSchema.table('submissions', {
  id: uuid('id').defaultRandom().primaryKey(),
  submittedBy: uuid('submitted_by')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  entityType: submissionEntityEnum('entity_type').notNull(),
  entityId: uuid('entity_id'),
  action: submissionActionEnum('action').notNull(),
  payload: jsonb('payload').$type<Record<string, unknown>>().notNull(),
  status: submissionStatusEnum('status').notNull().default('pending'),
  reviewedBy: uuid('reviewed_by').references(() => users.id, { onDelete: 'set null' }),
  reviewNotes: text('review_notes'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
});
