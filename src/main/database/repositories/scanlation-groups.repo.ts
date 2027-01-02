import { ScanlationGroupContract } from '@shared/contracts/database/scanlation-groups/scanlation-group.contract'
import { databaseConnection } from '../db-connection'
import { scanlationGroup } from '../schemas/scanlation-group.schema'
import { isNotNull, inArray } from 'drizzle-orm'
import { ScanlationGroupMapper } from '../mappers/scanlation-group.mappter'
import { UpsertScanlationGroupCommand } from '@shared/commands/repositories/scanlation-groups/upsert-scanlation-groups.command'

class ScanlationGroupsRepository {
  private get db(): ReturnType<typeof databaseConnection.getDb> {
    return databaseConnection.getDb()
  }

  // Upsert scanlation groups based on the provided command array, if they already exist update them, otherwise insert new records with avoidedAt set to null
  upsertScanlationGroup(command: UpsertScanlationGroupCommand[]): void {
    this.db.transaction((tx) => {
      command.forEach((cmd) => {
        tx.insert(scanlationGroup)
          .values({ groupId: cmd.id, name: cmd.name })
          .onConflictDoUpdate({
            target: scanlationGroup.groupId,
            set: { name: cmd.name }
          })
          .run()
      })
    })
  }

  // Get all scanlation groups that are marked as avoided
  getAvoidedScanlationGroups(): ScanlationGroupContract[] {
    const result = this.db
      .select({
        id: scanlationGroup.groupId,
        name: scanlationGroup.name
      })
      .from(scanlationGroup)
      .where(isNotNull(scanlationGroup.avoidedAt))
      .all()

    return result.map(ScanlationGroupMapper.toScanlationGroup)
  }

  // Given a list of group IDs, mark them as avoided by setting the avoidedAt column to the current timestamp
  avoidScanlationGroups(groupId: string[]): void {
    this.db
      .update(scanlationGroup)
      .set({ avoidedAt: new Date() })
      .where(inArray(scanlationGroup.groupId, groupId))
      .run()
  }

  // Given a list of group IDs, unmark them as avoided by setting the avoidedAt column to null
  unavoidScanlationGroups(groupId: string[]): void {
    this.db
      .update(scanlationGroup)
      .set({ avoidedAt: null })
      .where(inArray(scanlationGroup.groupId, groupId))
      .run()
  }
}

export const scanlationGroupsRepo = new ScanlationGroupsRepository()
