import { UniqueEntityId } from './unique-entity-id'

interface DefaultEntityValues {
  createdAt?: Date
  updatedAt?: Date
  deletedAt?: Date
}

export class DefaultEntity<T extends object> {
  private _id: UniqueEntityId
  protected props: T & DefaultEntityValues

  protected constructor(props: T & DefaultEntityValues, id?: UniqueEntityId) {
    this._id = id ?? new UniqueEntityId()

    this.props = {
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt ?? new Date(),
      ...props,
    }
  }

  get id(): string {
    return this._id.id
  }
}
