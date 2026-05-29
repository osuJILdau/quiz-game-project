import type { QuizPageProps } from '../types/componentProps'

export function QuizPage({
  quiz,
  currentQuestionIndex,
  answers,
  onAnswer,
  onNext,
  onPrevious,
  onHome,
}: QuizPageProps) {
  const currentQuestion = quiz.questions[currentQuestionIndex]
  const currentAnswer = answers[currentQuestionIndex]
  const answeredCount = answers.filter((answer) => answer !== null).length
  const isLastQuestion = currentQuestionIndex === quiz.questions.length - 1
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100

  return (
    <main className="quiz-layout">
      <section className="quiz-panel" aria-labelledby="question-title">
        <div className="quiz-topline">
          <button className="ghost-button" type="button" onClick={onHome}>
            Все тесты
          </button>
          <span>
            {answeredCount}/{quiz.questions.length} отвечено
          </span>
        </div>

        <div className="progress-area" aria-label="Прогресс теста">
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          <span>
            Вопрос {currentQuestionIndex + 1} / {quiz.questions.length}
          </span>
        </div>

        <div className="question-block">
          <p className="quiz-name">
            {quiz.icon} {quiz.title}
          </p>
          <h1 id="question-title">{currentQuestion.text}</h1>
        </div>

        <div className="answers-list">
          {currentQuestion.answers.map((answer, answerIndex) => (
            <label
              className={
                currentAnswer === answerIndex
                  ? 'answer-option selected'
                  : 'answer-option'
              }
              key={answer}
            >
              <input
                type="radio"
                name="answer"
                value={answerIndex}
                checked={currentAnswer === answerIndex}
                onChange={() => onAnswer(answerIndex)}
              />
              <span className="answer-index">{answerIndex + 1}</span>
              <span>{answer}</span>
            </label>
          ))}
        </div>

        <div className="quiz-nav">
          <button
            className="secondary-button"
            type="button"
            onClick={onPrevious}
            disabled={currentQuestionIndex === 0}
          >
            Назад
          </button>
          <button
            className="primary-button"
            type="button"
            onClick={onNext}
            disabled={currentAnswer === null}
          >
            {isLastQuestion ? 'Завершить' : 'Далее'}
          </button>
        </div>

        {currentAnswer === null && (
          <p className="quiz-hint">Выбери ответ, чтобы продолжить.</p>
        )}
      </section>
    </main>
  )
}
