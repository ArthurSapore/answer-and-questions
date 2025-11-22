import { UniqueEntityId } from '@/core/entity/unique-entity-id'
import { DefaultUseCase } from '@/core/use-case/default-use-case'
import { Answer } from '../../enterprise/entities/answer-entity'
import { AnswerRepository } from '../repositories/answer-repository'
import { QuestionRepository } from '../repositories/question-repository'

interface AnswerQuestionRequest {
  authorId: string
  questionId: string
  content: string
}

export class AnswerQuestionUseCase implements DefaultUseCase<AnswerQuestionRequest, Answer> {
  constructor(
    private readonly answerRepository: AnswerRepository,
    private readonly questionRepository: QuestionRepository,
  ) {}

  async execute(request: AnswerQuestionRequest): Promise<Answer> {
    const { authorId, content, questionId } = request

    const question = await this.questionRepository.findOne(
      new UniqueEntityId(questionId),
    )

    if (!question) {
      throw new Error('Question not found')
    }

    const answer = Answer.create({
      authorId: new UniqueEntityId(authorId),
      content,
      questionId,
    })

    await this.answerRepository.save(answer)

    return answer
  }
}
