import { scanlationGroupsRepo } from '../../database/repositories/scanlation-groups.repo'
import { wrapIpcHandler } from '../wrap-handler'

export function registerScanlationGroupHandlers(): void {
  wrapIpcHandler('scanlation-group:get-avoided', async () => {
    return scanlationGroupsRepo.getAvoidedScanlationGroups()
  })

  wrapIpcHandler('scanlation-group:avoid', async (_, groupIds: unknown) => {
    if (!Array.isArray(groupIds)) {
      throw new TypeError('Invalid groupIds')
    }

    return scanlationGroupsRepo.avoidScanlationGroups(groupIds)
  })

  wrapIpcHandler('scanlation-group:unavoid', async (_, groupIds: unknown) => {
    if (!Array.isArray(groupIds)) {
      throw new TypeError('Invalid groupIds')
    }

    return scanlationGroupsRepo.unavoidScanlationGroups(groupIds)
  })
}
