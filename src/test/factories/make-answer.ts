import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import {
  Answer,
  AnswerModel,
} from '@/domain/forum/enterprise/entities/answer-entity'
import { faker } from '@faker-js/faker'

interface makeAnswerProps extends Partial<AnswerModel> {}

export function makeFakeAnswer(override?: makeAnswerProps): Answer {
  return Answer.create({
    content: faker.lorem.sentence(),
    authorId: new UniqueEntityId(),
    questionId: new UniqueEntityId().id,
    ...override,
  })
}
