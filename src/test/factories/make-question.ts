import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import {
  Question,
  QuestionModel,
} from '@/domain/forum/enterprise/entities/question-entity'
import { faker } from '@faker-js/faker'

interface makeFakeQuestionProps extends Partial<QuestionModel> {}

export function makeFakeQuestion(override?: makeFakeQuestionProps) {
  return Question.create({
    content: faker.lorem.sentence(),
    authorId: new UniqueEntityId(),
    ...override,
  })
}
