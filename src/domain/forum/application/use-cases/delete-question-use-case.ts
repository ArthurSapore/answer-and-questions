import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { ForbiddenError, NotFoundError } from '@/core/error/error-handling'
import { DefaultUseCase } from '@/core/use-case/default-use-case'
import { QuestionRepository } from '../repositories/question-repository'

interface DeleteQuestionRequest {
  questionId: string
  user: any
}

export class DeleteQuestionUseCase implements DefaultUseCase<DeleteQuestionRequest, void> {
  constructor(private readonly questionsRepository: QuestionRepository) {}

  async execute(request: DeleteQuestionRequest): Promise<void> {
    const {
    questionId: _questionId,
    user,
  } = request

    const questionId = new UniqueEntityId(_questionId)
    const question = await this.questionsRepository.findOne(questionId)

    if (!question) {
      throw new NotFoundError(`Question not found`)
    }

    if (user.id !== question.authorId) {
      throw new ForbiddenError(
        `You dont have permission to delete this question`,
      )
    }

    await this.questionsRepository.delete(questionId)
  }
}
