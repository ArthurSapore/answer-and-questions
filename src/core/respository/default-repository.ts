import { UniqueEntityId } from '../entity/unique-entity-id'

export interface DefaultRepository<T> {
  save(sale: T): Promise<void>
  find(props: T): Promise<T[]>
  findOne(id: UniqueEntityId): Promise<T | null>
  delete(id: UniqueEntityId): Promise<void>
  update(id: UniqueEntityId, params: T): Promise<T>
}
