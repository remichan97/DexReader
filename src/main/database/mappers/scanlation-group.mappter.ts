import { ScanlationGroupContract } from '@shared/contracts/database/scanlation-groups/scanlation-group.contract'

type AvoidScanlationGroup = {
  id: string
  name: string
}

export class ScanlationGroupMapper {
  static toScanlationGroup(data: AvoidScanlationGroup): ScanlationGroupContract {
    return {
      id: data.id,
      name: data.name
    }
  }
}
