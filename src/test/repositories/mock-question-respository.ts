import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { QuestionRepository } from '@/domain/forum/application/repositories/question-repository'
import { Question } from '@/domain/forum/enterprise/entities/question-entity'

export class MockQuestionRepository implements QuestionRepository {
  private questions: Question[] = []

  async findOne(id: UniqueEntityId): Promise<Question | null> {
    return this.questions.find((question) => question.id === id.id) ?? null
  }

  async find(props: Question): Promise<Question[]> {
    return this.questions.filter((question) => question)
  }

  async save(question: Question): Promise<void> {
    this.questions.push(question)
  }

  async delete(id: UniqueEntityId): Promise<void> {
    this.questions = this.questions.filter((question) => question.id !== id.id)
  }

  async update(id: UniqueEntityId, params: Question): Promise<Question> {
    this.questions = this.questions.map((question) =>
      question.id === id.id ? params : question,
    )
    return params
  }
}
