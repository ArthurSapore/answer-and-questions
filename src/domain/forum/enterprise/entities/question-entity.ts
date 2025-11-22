import { DefaultEntity } from '../../../../core/entity/default-entity'
import { UniqueEntityId } from '../../../../core/entity/unique-entity-id'

export interface QuestionModel {
  authorId: UniqueEntityId
  content: string
}

export class Question extends DefaultEntity<QuestionModel> {
  static create(props: QuestionModel, id?: UniqueEntityId): Question {
    return new Question(props, id)
  }

  get content(): string {
    return this.props.content
  }

  get authorId(): string {
    return this.props.authorId.id
  }

  set content(newContent: string) {
    this.props.content = newContent
    this.updatedEntity()
  }

  private updatedEntity() {
    this.props.updatedAt = new Date()
  }
}
