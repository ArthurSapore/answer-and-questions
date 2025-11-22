import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { MockQuestionRepository } from '@/test/repositories/mock-question-respository'
import { faker } from '@faker-js/faker'
import { describe, expect, it } from 'bun:test'
import { CreateQuestionUseCase } from './create-question-use-case'

describe('create question use case', () => {
  const mockQuestionRepository = new MockQuestionRepository()

  it('should create a question', async () => {
    const content = faker.lorem.sentence()
    const question = new CreateQuestionUseCase(mockQuestionRepository)

    const newQuestion = await question.execute({
      content,
      authorId: new UniqueEntityId('id'),
    })

    expect(newQuestion.content).toEqual(content)
  })
})
