import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { DefaultEntity } from '../../../../core/entity/default-entity'

export interface AnswerModel {
  authorId: UniqueEntityId
  content: string
  questionId: string
}

export class Answer extends DefaultEntity<AnswerModel> {
  static create(props: AnswerModel, id?: UniqueEntityId) {
    return new Answer(props, id)
  }

  get content() {
    return this.props.content
  }

  get authorId() {
    return this.props.authorId.id
  }

  get questionId() {
    return this.props.questionId
  }

  set content(newContent: string) {
    this.props.content = newContent
    this.updatedEntity()
  }

  private updatedEntity() {
    this.props.updatedAt = new Date()
  }
}
