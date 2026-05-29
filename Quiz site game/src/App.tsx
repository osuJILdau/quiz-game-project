import { useMemo, useState } from 'react'
import './App.css'
import { Header } from './components/Header'
import { HomePage } from './components/HomePage'
import { QuizPage } from './components/QuizPage'
import { ResultPage } from './components/ResultPage'
import { findQuizById, quizzes } from './data/quizData'
import type { AnswerSheet, Quiz, QuizResult, Screen } from './types/quiz'

const resultStorageKey = 'quizResult'
const currentTestStorageKey = 'currentTestId'

function createAnswerSheet(quiz: Quiz): AnswerSheet {
  return Array.from({ length: quiz.questions.length }, () => null)
}

function readStoredTestId() {
  return localStorage.getItem(currentTestStorageKey) ?? quizzes[0].id
}

function readStoredResult(): QuizResult | null {
  const rawResult = localStorage.getItem(resultStorageKey)

  if (!rawResult) {
    return null
  }

  try {
    const parsed = JSON.parse(rawResult) as Partial<QuizResult>
    if (
      typeof parsed.testId === 'string' &&
      typeof parsed.title === 'string' &&
      typeof parsed.score === 'number' &&
      typeof parsed.total === 'number' &&
      Array.isArray(parsed.answers)
    ) {
      return parsed as QuizResult
    }
  } catch {
    return null
  }

  return null
}

function App() {
  const initialQuiz = findQuizById(readStoredTestId())
  const [screen, setScreen] = useState<Screen>('home')
  const [selectedQuizId, setSelectedQuizId] = useState(initialQuiz.id)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<AnswerSheet>(() =>
    createAnswerSheet(initialQuiz),
  )
  const [result, setResult] = useState<QuizResult | null>(() =>
    readStoredResult(),
  )

  const selectedQuiz = useMemo(
    () => findQuizById(selectedQuizId),
    [selectedQuizId],
  )

  function goHome() {
    setScreen('home')
  }

  function startQuiz(quiz: Quiz) {
    localStorage.setItem(currentTestStorageKey, quiz.id)
    setSelectedQuizId(quiz.id)
    setCurrentQuestionIndex(0)
    setAnswers(createAnswerSheet(quiz))
    setScreen('quiz')
  }

  function handleAnswer(answerIndex: number) {
    setAnswers((currentAnswers) =>
      currentAnswers.map((answer, index) =>
        index === currentQuestionIndex ? answerIndex : answer,
      ),
    )
  }

  function finishQuiz() {
    const score = selectedQuiz.questions.reduce((total, question, index) => {
      return answers[index] === question.correct ? total + 1 : total
    }, 0)
    const nextResult: QuizResult = {
      testId: selectedQuiz.id,
      title: selectedQuiz.title,
      score,
      total: selectedQuiz.questions.length,
      answers,
      completedAt: new Date().toISOString(),
    }

    localStorage.setItem(resultStorageKey, JSON.stringify(nextResult))
    setResult(nextResult)
    setScreen('result')
  }

  function goNext() {
    const isLastQuestion =
      currentQuestionIndex === selectedQuiz.questions.length - 1

    if (answers[currentQuestionIndex] === null) {
      return
    }

    if (isLastQuestion) {
      finishQuiz()
      return
    }

    setCurrentQuestionIndex((index) => index + 1)
  }

  function goPrevious() {
    setCurrentQuestionIndex((index) => Math.max(0, index - 1))
  }

  return (
    <div className="app">
      <Header currentScreen={screen} onHome={goHome} />
      {screen === 'home' && (
        <HomePage
          lastResult={result}
          onShowResult={() => setScreen('result')}
          onStartQuiz={startQuiz}
        />
      )}
      {screen === 'quiz' && (
        <QuizPage
          answers={answers}
          currentQuestionIndex={currentQuestionIndex}
          onAnswer={handleAnswer}
          onHome={goHome}
          onNext={goNext}
          onPrevious={goPrevious}
          quiz={selectedQuiz}
        />
      )}
      {screen === 'result' && (
        <ResultPage result={result} onHome={goHome} onRetry={startQuiz} />
      )}
    </div>
  )
}

export default App
