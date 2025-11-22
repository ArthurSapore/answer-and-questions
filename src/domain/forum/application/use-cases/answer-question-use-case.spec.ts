import { makeFakeQuestion } from '@/test/factories/make-question'
import { MockAnswerRepository } from '@/test/repositories/mock-answer-repository'
import { MockQuestionRepository } from '@/test/repositories/mock-question-respository'
import { faker } from '@faker-js/faker'
import { randomUUIDv7 } from 'bun'
import { describe, expect, it } from 'bun:test'
import { AnswerQuestionUseCase } from './answer-question-use-case'

describe('answer question use case', () => {
  const mockAnswerRepository = new MockAnswerRepository()
  const mockQuestionRepository = new MockQuestionRepository()

  it('should answer a question', async () => {
    const content = faker.lorem.sentence()

    const answerQuestion = new AnswerQuestionUseCase(
      mockAnswerRepository,
      mockQuestionRepository,
    )

    const fakeQuestion = makeFakeQuestion()
    await mockQuestionRepository.save(fakeQuestion)

    const newAnswer = await answerQuestion.execute({
      questionId: fakeQuestion.id,
      authorId: randomUUIDv7(),
      content,
    })

    expect(newAnswer.content).toEqual(content)
  })
})
