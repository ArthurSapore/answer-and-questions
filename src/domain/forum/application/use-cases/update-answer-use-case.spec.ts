import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { ForbiddenError, NotFoundError } from '@/core/error/error-handling'
import { makeFakeAnswer } from '@/test/factories/make-answer'
import { MockAnswerRepository } from '@/test/repositories/mock-answer-repository'
import { faker } from '@faker-js/faker'
import { randomUUIDv7 } from 'bun'
import { describe, expect, it } from 'bun:test'
import { UpdateAnswerUseCase } from './update-answer-use-case'

describe('update answer use case', () => {
  const mockAnswerRepository = new MockAnswerRepository()

  it('should update an existing Answer', async () => {
    const newContent = faker.lorem.sentence()
    const fakeUser = { id: randomUUIDv7() }
    const fakeAnswer = makeFakeAnswer({
      authorId: new UniqueEntityId(fakeUser.id),
    })

    await mockAnswerRepository.save(fakeAnswer)

    const updateAnswer = new UpdateAnswerUseCase(mockAnswerRepository)

    const updatedAnswer = await updateAnswer.execute({
      answerId: fakeAnswer.id,
      content: newContent,
      user: fakeUser,
    })
    expect(updatedAnswer.content).toEqual(newContent)
  })

  it('should throw an error if answer does not exist', async () => {
    const fakeUser = { id: randomUUIDv7() }
    const fakeAnswer = makeFakeAnswer()

    const updateAnswer = new UpdateAnswerUseCase(mockAnswerRepository)

    await expect(
      updateAnswer.execute({
        answerId: fakeAnswer.id,
        content: 'new content',
        user: fakeUser,
      }),
    ).rejects.toBeInstanceOf(NotFoundError)
  })

  it("should throw an error if user is not answer's author", async () => {
    const fakeAnswer = makeFakeAnswer()

    const updateAnswer = new UpdateAnswerUseCase(mockAnswerRepository)
    await mockAnswerRepository.save(fakeAnswer)

    await expect(
      updateAnswer.execute({
        answerId: fakeAnswer.id,
        content: 'new content',
        user: { id: randomUUIDv7() },
      }),
    ).rejects.toBeInstanceOf(ForbiddenError)
  })
})
