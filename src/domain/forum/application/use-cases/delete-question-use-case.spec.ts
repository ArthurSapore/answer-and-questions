import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { ForbiddenError, NotFoundError } from '@/core/error/error-handling'
import { makeFakeQuestion } from '@/test/factories/make-question'
import { MockQuestionRepository } from '@/test/repositories/mock-question-respository'
import { randomUUIDv7 } from 'bun'
import { describe, expect, it } from 'bun:test'
import { DeleteQuestionUseCase } from './delete-question-use-case'

describe('delete question use case', () => {
  const mockQuestionRepository = new MockQuestionRepository()

  it('should delete an existing question', async () => {
    const fakeUser = {
      id: randomUUIDv7(),
    }

    const fakeQuestion = makeFakeQuestion({
      authorId: new UniqueEntityId(fakeUser.id),
    })

    await mockQuestionRepository.save(fakeQuestion)

    const deleteQuestion = new DeleteQuestionUseCase(mockQuestionRepository)

    await deleteQuestion.execute({
      questionId: fakeQuestion.id,
      user: fakeUser,
    })
  })

  it('should throw an error if question does not exist', async () => {
    const fakeUser = {
      id: randomUUIDv7(),
    }

    const fakeQuestion = makeFakeQuestion({
      authorId: new UniqueEntityId(fakeUser.id),
    })

    const deleteQuestion = new DeleteQuestionUseCase(mockQuestionRepository)

    await expect(
      deleteQuestion.execute({
        questionId: fakeQuestion.id,
        user: fakeUser,
      }),
    ).rejects.toBeInstanceOf(NotFoundError)
  })

  it('should not be able to delete a question if user it is not author', async () => {
    const fakeQuestion = makeFakeQuestion({ authorId: new UniqueEntityId() })
    await mockQuestionRepository.save(fakeQuestion)

    const deleteQuestion = new DeleteQuestionUseCase(mockQuestionRepository)

    await expect(
      deleteQuestion.execute({
        questionId: fakeQuestion.id,
        user: { id: randomUUIDv7() },
      }),
    ).rejects.toBeInstanceOf(ForbiddenError)
  })
})
