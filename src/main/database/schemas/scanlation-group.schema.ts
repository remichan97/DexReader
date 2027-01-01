import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const scanlationGroup = sqliteTable('scanlation_group', {
  groupId: text('group_id').primaryKey(),
  name: text('name').notNull(),
  avoidedAt: integer('avoided_at', { mode: 'timestamp' }) // undefined/null if not avoided
})
