import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { AnswerRepository } from '@/domain/forum/application/repositories/answer-repository'
import { Answer } from '@/domain/forum/enterprise/entities/answer-entity'

export class MockAnswerRepository implements AnswerRepository {
  private answers: Array<Answer> = []

  async save(sale: Answer): Promise<void> {
    this.answers.push(sale)
    return void 0
  }

  async find(): Promise<Answer[]> {
    return this.answers
  }

  async findOne(id: UniqueEntityId): Promise<Answer | null> {
    return this.answers.find((sale) => sale.id === id.id) ?? null
  }

  async delete(id: UniqueEntityId): Promise<void> {
    this.answers = this.answers.filter((answer) => answer.id !== id.id)
  }

  async update(id: UniqueEntityId, params: Answer): Promise<Answer> {
    this.answers = this.answers.map((answer) =>
      answer.id === id.id ? params : answer,
    )
    return params
  }
}
