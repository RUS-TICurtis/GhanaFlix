import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/schema/index.ts',
  out: './drizzle',
  dialect: 'postgresql',
  schemaFilter: ['auth', 'tgmdb', 'ghanaflix'],
  dbCredentials: {
    url:
      process.env.DATABASE_URL ??
      'postgresql://ghanaflix:ghanaflix_dev@localhost:5432/ghanaflix',
  },
});
