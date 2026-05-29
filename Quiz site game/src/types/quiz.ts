export type Screen = 'home' | 'quiz' | 'result'

export type Question = {
  text: string
  answers: string[]
  correct: number
}

export type Quiz = {
  id: string
  title: string
  icon: string
  description: string
  accent: string
  timeLimitMinutes: number
  questions: Question[]
}

export type AnswerSheet = Array<number | null>

export type QuizResult = {
  testId: string
  title: string
  score: number
  total: number
  answers: AnswerSheet
  completedAt: string
}
