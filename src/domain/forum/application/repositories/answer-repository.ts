import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { Answer } from '../../enterprise/entities/answer-entity'
import { DefaultRepository } from '@/core/respository/default-repository'

export interface AnswerRepository extends DefaultRepository<Answer> {}
