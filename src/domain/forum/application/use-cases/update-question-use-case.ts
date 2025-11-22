import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { ForbiddenError, NotFoundError } from '@/core/error/error-handling'
import { DefaultUseCase } from '@/core/use-case/default-use-case'
import { Question } from '../../enterprise/entities/question-entity'
import { QuestionRepository } from '../repositories/question-repository'

interface UpadateQuestionRequest {
  questionId: string
  content: string
  user: any
}

export class UpdateQuestionUseCase implements DefaultUseCase<UpadateQuestionRequest, Question> {
  constructor(private readonly questionsRepository: QuestionRepository) {}

  async execute(request: UpadateQuestionRequest): Promise<Question> {
    const { questionId: _questionId, content: newContent, user } = request

    const questionId = new UniqueEntityId(_questionId)

    const question = await this.questionsRepository.findOne(questionId)

    if (!question) {
      throw new NotFoundError('Question not found.')
    }

    if (question.authorId !== user.id) {
      throw new ForbiddenError(
        'You dont have permission to update this question.',
      )
    }

    question.content = newContent

    return this.questionsRepository.update(questionId, question)
  }
}
