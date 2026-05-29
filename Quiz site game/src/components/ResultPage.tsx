import { findQuizById } from '../data/quizData'
import type { ResultPageProps } from '../types/componentProps'

function getResultMessage(percentage: number) {
  if (percentage === 100) {
    return 'Идеально! Ты настоящий эксперт.'
  }

  if (percentage >= 70) {
    return 'Отличный результат. Осталось добрать пару деталей.'
  }

  if (percentage >= 50) {
    return 'Хорошо, но есть куда расти.'
  }

  return 'Попробуй еще раз и закрепи сложные вопросы.'
}

export function ResultPage({ result, onRetry, onHome }: ResultPageProps) {
  if (!result) {
    return (
      <main className="result-layout">
        <section className="result-card">
          <p className="eyebrow">Результат</p>
          <h1>Результаты не найдены</h1>
          <p className="muted-text">Начни любой тест, чтобы получить оценку.</p>
          <button className="primary-button" type="button" onClick={onHome}>
            На главную
          </button>
        </section>
      </main>
    )
  }

  const quiz = findQuizById(result.testId)
  const percentage = Math.round((result.score / result.total) * 100)

  return (
    <main className="result-layout">
      <section className="result-card">
        <p className="eyebrow">Результат теста</p>
        <h1>{result.title}</h1>
        <div className="score-display" aria-label="Итоговый счет">
          <strong>{result.score}</strong>
          <span>/ {result.total}</span>
        </div>
        <div className="percentage-line">
          <span>{percentage}%</span>
          <div className="score-bar">
            <div className="score-fill" style={{ width: `${percentage}%` }} />
          </div>
        </div>
        <p className="result-message">{getResultMessage(percentage)}</p>

        <div className="result-actions">
          <button className="primary-button" type="button" onClick={() => onRetry(quiz)}>
            Пройти еще раз
          </button>
          <button className="secondary-button" type="button" onClick={onHome}>
            Другие тесты
          </button>
        </div>
      </section>

      <section className="review-section" aria-labelledby="review-title">
        <div className="section-header">
          <p className="eyebrow">Разбор</p>
          <h2 id="review-title">Ответы по вопросам</h2>
        </div>
        <div className="review-list">
          {quiz.questions.map((question, index) => {
            const selectedAnswer = result.answers[index]
            const isCorrect = selectedAnswer === question.correct

            return (
              <article
                className={isCorrect ? 'review-item correct' : 'review-item wrong'}
                key={question.text}
              >
                <div className="review-status">{isCorrect ? 'Верно' : 'Ошибка'}</div>
                <h3>{question.text}</h3>
                <p>
                  Твой ответ:{' '}
                  <strong>
                    {selectedAnswer === null
                      ? 'нет ответа'
                      : question.answers[selectedAnswer]}
                  </strong>
                </p>
                {!isCorrect && (
                  <p>
                    Правильно: <strong>{question.answers[question.correct]}</strong>
                  </p>
                )}
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}
