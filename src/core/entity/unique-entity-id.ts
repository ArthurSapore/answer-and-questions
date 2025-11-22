import { randomUUIDv7 } from 'bun'

export class UniqueEntityId {
  private value: string

  constructor(id?: string) {
    this.value = id ?? randomUUIDv7()
  }

  get id(): string {
    return this.value
  }
}
