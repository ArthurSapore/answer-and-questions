import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { ForbiddenError, NotFoundError } from '@/core/error/error-handling'
import { DefaultUseCase } from '@/core/use-case/default-use-case'
import { Answer } from '../../enterprise/entities/answer-entity'
import { AnswerRepository } from '../repositories/answer-repository'

interface UpadateAnswerRequest {
  answerId: string
  content: string
  user: any
}

export class UpdateAnswerUseCase implements DefaultUseCase<UpadateAnswerRequest, Answer>{
  constructor(private readonly answersRepository: AnswerRepository) {}

  async execute(request: UpadateAnswerRequest): Promise<Answer> {
    const { answerId: _answerId, content: newContent, user } = request

    const answerId = new UniqueEntityId(_answerId)

    const answer = await this.answersRepository.findOne(answerId)

    if (!answer) {
      throw new NotFoundError('Answer not found.')
    }

    if (answer.authorId !== user.id) {
      throw new ForbiddenError(
        'You dont have permission to update this answer.',
      )
    }

    answer.content = newContent

    return this.answersRepository.update(answerId, answer)
  }
}
