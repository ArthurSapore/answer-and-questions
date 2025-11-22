import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { ForbiddenError, NotFoundError } from '@/core/error/error-handling'
import { makeFakeAnswer } from '@/test/factories/make-answer'
import { MockAnswerRepository } from '@/test/repositories/mock-answer-repository'
import { randomUUIDv7 } from 'bun'
import { describe, expect, it } from 'bun:test'
import { DeleteAnswerUseCase } from './delete-answer-use-case'

describe('delete answer use case', () => {
  const mockAnswerRepository = new MockAnswerRepository()

  it('should delete an existing Answer', async () => {
    const fakeUser = { id: randomUUIDv7() }
    const fakeAnswer = makeFakeAnswer({
      authorId: new UniqueEntityId(fakeUser.id),
    })

    await mockAnswerRepository.save(fakeAnswer)

    const deleteAnswer = new DeleteAnswerUseCase(mockAnswerRepository)
    deleteAnswer.execute({ answerId: fakeAnswer.id, user: fakeUser })
  })

  it('should throw an error if answer does not exist', async () => {
    const fakeUser = { id: randomUUIDv7() }
    const fakeAnswer = makeFakeAnswer()

    const deleteAnswer = new DeleteAnswerUseCase(mockAnswerRepository)

    await expect(
      deleteAnswer.execute({ answerId: fakeAnswer.id, user: fakeUser }),
    ).rejects.toBeInstanceOf(NotFoundError)
  })

  it("should throw an error if user is not answer's author", async () => {
    const fakeAnswer = makeFakeAnswer()

    const deleteAnswer = new DeleteAnswerUseCase(mockAnswerRepository)
    await mockAnswerRepository.save(fakeAnswer)

    await expect(
      deleteAnswer.execute({
        answerId: fakeAnswer.id,
        user: { id: randomUUIDv7() },
      }),
    ).rejects.toBeInstanceOf(ForbiddenError)
  })
})
