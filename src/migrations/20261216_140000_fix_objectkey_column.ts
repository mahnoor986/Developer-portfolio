import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Payload names the Blob plugin's `_objectKey` field column "_objectkey" (leading "_" kept, rest
// snake-cased by to-snake-case, which does not split before "K"). The previous migration created
// "_object_key", so every media read failed. Add the right column and drop the wrong one.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;
  ALTER TABLE "media" DROP COLUMN IF EXISTS "_object_key";`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "_object_key" varchar;
  ALTER TABLE "media" DROP COLUMN IF EXISTS "_objectkey";`)
}
