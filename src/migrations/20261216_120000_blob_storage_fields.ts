import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Columns the Vercel Blob storage plugin adds to media. The first migrations were made with the
// plugin off (no token locally), so production, where it is on, failed to read media without them.
export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "prefix" varchar DEFAULT '';
  ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "_object_key" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" DROP COLUMN IF EXISTS "prefix";
  ALTER TABLE "media" DROP COLUMN IF EXISTS "_object_key";`)
}
