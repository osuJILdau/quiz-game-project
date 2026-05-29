import type { AnswerSheet, Quiz, QuizResult, Screen } from './quiz'

export type HeaderProps = {
  currentScreen: Screen
  onHome: () => void
}

export type HomePageProps = {
  onStartQuiz: (quiz: Quiz) => void
  lastResult: QuizResult | null
  onShowResult: () => void
}

export type TestCardProps = {
  quiz: Quiz
  onStartQuiz: (quiz: Quiz) => void
}

export type QuizPageProps = {
  quiz: Quiz
  currentQuestionIndex: number
  answers: AnswerSheet
  onAnswer: (answerIndex: number) => void
  onNext: () => void
  onPrevious: () => void
  onHome: () => void
}

export type ResultPageProps = {
  result: QuizResult | null
  onRetry: (quiz: Quiz) => void
  onHome: () => void
}
