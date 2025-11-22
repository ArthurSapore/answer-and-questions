import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { Question } from '../../enterprise/entities/question-entity'
import { DefaultRepository } from '@/core/respository/default-repository'

export interface QuestionRepository extends DefaultRepository<Question> {}
