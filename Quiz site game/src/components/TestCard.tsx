import type { CSSProperties } from 'react'
import type { TestCardProps } from '../types/componentProps'

export function TestCard({ quiz, onStartQuiz }: TestCardProps) {
  const cardStyle = { '--accent': quiz.accent } as CSSProperties

  return (
    <article className="test-card" style={cardStyle}>
      <div className="test-icon" aria-hidden="true">
        {quiz.icon}
      </div>
      <div className="test-card-body">
        <h3>{quiz.title}</h3>
        <p>{quiz.description}</p>
      </div>
      <div className="test-meta">
        <span>{quiz.questions.length} вопросов</span>
        <span>{quiz.timeLimitMinutes} минут</span>
      </div>
      <button className="primary-button" type="button" onClick={() => onStartQuiz(quiz)}>
        Начать тест
      </button>
    </article>
  )
}
