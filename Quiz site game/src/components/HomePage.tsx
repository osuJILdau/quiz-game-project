import { quizzes } from '../data/quizData'
import type { HomePageProps } from '../types/componentProps'
import { TestCard } from './TestCard'

export function HomePage({
  onStartQuiz,
  lastResult,
  onShowResult,
}: HomePageProps) {
  const totalQuestions = quizzes.reduce(
    (sum, quiz) => sum + quiz.questions.length,
    0,
  )

  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Интерактивная квиз-платформа</p>
          <h1>Проверь знания без перезагрузки страниц</h1>
          <p className="hero-text">
            Выбери тему, отвечай на вопросы и сразу смотри результат с разбором.
          </p>
        </div>
        <div className="hero-stats" aria-label="Статистика квизов">
          <div>
            <strong>{quizzes.length}</strong>
            <span>теста</span>
          </div>
          <div>
            <strong>{totalQuestions}</strong>
            <span>вопросов</span>
          </div>
          {lastResult && (
            <button className="last-result-button" type="button" onClick={onShowResult}>
              Последний результат: {lastResult.score}/{lastResult.total}
            </button>
          )}
        </div>
      </section>

      <section className="tests-section" aria-labelledby="tests-title">
        <div className="section-header">
          <p className="eyebrow">Доступные тесты</p>
          <h2 id="tests-title">Выбери тему</h2>
        </div>
        <div className="tests-grid">
          {quizzes.map((quiz) => (
            <TestCard key={quiz.id} quiz={quiz} onStartQuiz={onStartQuiz} />
          ))}
        </div>
      </section>
    </main>
  )
}
