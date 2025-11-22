import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { ForbiddenError, NotFoundError } from '@/core/error/error-handling'
import { makeFakeQuestion } from '@/test/factories/make-question'
import { MockQuestionRepository } from '@/test/repositories/mock-question-respository'
import { faker } from '@faker-js/faker'
import { randomUUIDv7 } from 'bun'
import { describe, expect, it } from 'bun:test'
import { UpdateQuestionUseCase } from './update-question-use-case'

describe('update question use case', () => {
  const mockQuestionRepository = new MockQuestionRepository()

  it('should update an existing question', async () => {
    const newContent = faker.lorem.sentence()
    const fakeUser = {
      id: randomUUIDv7(),
    }

    const fakeQuestion = makeFakeQuestion({
      authorId: new UniqueEntityId(fakeUser.id),
    })

    await mockQuestionRepository.save(fakeQuestion)

    const updateQuestion = new UpdateQuestionUseCase(mockQuestionRepository)

    const updatedQuestion = await updateQuestion.execute({
      questionId: fakeQuestion.id,
      content: newContent,
      user: fakeUser,
    })

    expect(updatedQuestion.content).toEqual(newContent)
  })

  it('should throw an error if question does not exist', async () => {
    const fakeUser = {
      id: randomUUIDv7(),
    }

    const fakeQuestion = makeFakeQuestion({
      authorId: new UniqueEntityId(fakeUser.id),
    })

    const updateQuestion = new UpdateQuestionUseCase(mockQuestionRepository)

    await expect(
      updateQuestion.execute({
        questionId: fakeQuestion.id,
        content: 'new content',
        user: fakeUser,
      }),
    ).rejects.toBeInstanceOf(NotFoundError)
  })

  it('should not be able to update a question if user it is not author', async () => {
    const fakeQuestion = makeFakeQuestion({ authorId: new UniqueEntityId() })
    await mockQuestionRepository.save(fakeQuestion)

    const updateQuestion = new UpdateQuestionUseCase(mockQuestionRepository)

    await expect(
      updateQuestion.execute({
        questionId: fakeQuestion.id,
        content: 'new content',
        user: { id: randomUUIDv7() },
      }),
    ).rejects.toBeInstanceOf(ForbiddenError)
  })
})
