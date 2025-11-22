import { DefaultEntity } from '@/core/entity/default-entity'
import { UniqueEntityId } from '@/core/entity/unique-entity-id'

interface AdministratorModel {
  name: string
}

export class Administrator extends DefaultEntity<AdministratorModel> {
  static create(props: AdministratorModel, id?: UniqueEntityId): Administrator {
    const administrator = new Administrator(
      {
        name: props.name,
      },
      id,
    )

    return administrator
  }
}
