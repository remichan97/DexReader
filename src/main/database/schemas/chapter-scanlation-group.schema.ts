import { primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { chapter } from './chapter.schema'
import { scanlationGroup } from './scanlation-group.schema'

export const chapterScanlationGroup = sqliteTable(
  'chapter_scanlation_group',
  {
    chapterId: text('chapter_id')
      .notNull()
      .references(() => chapter.chapterId, { onDelete: 'cascade' }),
    groupId: text('group_id')
      .notNull()
      .references(() => scanlationGroup.groupId, { onDelete: 'cascade' })
  },
  (table) => [
    primaryKey({ name: 'chapter_to_scanlation_group', columns: [table.chapterId, table.groupId] })
  ]
)
