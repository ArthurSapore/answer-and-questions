import { DefaultUseCase } from '@/core/use-case/default-use-case'
import { QuestionRepository } from '@/domain/forum/application/repositories/question-repository'
import {
  Question,
  QuestionModel,
} from '@/domain/forum/enterprise/entities/question-entity'

export interface CreateQuestionRequest extends QuestionModel {}

export class CreateQuestionUseCase implements DefaultUseCase<CreateQuestionRequest, Question> {
  constructor(private readonly answerRepository: QuestionRepository) {}

  async execute(request: CreateQuestionRequest): Promise<Question> {
    const { authorId, content } = request

    const sale = Question.create({
      content,
      authorId,
    })

    await this.answerRepository.save(sale)

    return sale
  }
}
