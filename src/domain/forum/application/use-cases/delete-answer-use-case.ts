import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { ForbiddenError, NotFoundError } from '@/core/error/error-handling'
import { DefaultUseCase } from '@/core/use-case/default-use-case'
import { AnswerRepository } from '../repositories/answer-repository'

interface DeleteAnswerRequest {
  answerId: string
  user: any
}

export class DeleteAnswerUseCase implements DefaultUseCase<DeleteAnswerRequest, void> {
  constructor(private readonly answersRepository: AnswerRepository) {}

  async execute(request: DeleteAnswerRequest): Promise<void> {
    const { answerId: _answerId, user } = request

    const answerId = new UniqueEntityId(_answerId)
    const answer = await this.answersRepository.findOne(answerId)

    if (!answer) {
      throw new NotFoundError(`Answer not found`)
    }

    if (answer.authorId !== user.id) {
      throw new ForbiddenError(`You dont have permission to delete this answer`)
    }

    await this.answersRepository.delete(answerId)
  }
}
