import type { Quiz } from '../types/quiz'

export const quizzes: Quiz[] = [
  {
    id: '1',
    title: 'География мира',
    icon: '🌍',
    description: 'Страны, столицы, океаны и континенты',
    accent: '#2563eb',
    timeLimitMinutes: 5,
    questions: [
      {
        text: 'Какая страна самая большая по площади?',
        answers: ['США', 'Канада', 'Россия', 'Китай'],
        correct: 2,
      },
      {
        text: 'Какая столица Франции?',
        answers: ['Берлин', 'Мадрид', 'Париж', 'Лондон'],
        correct: 2,
      },
      {
        text: 'Какой океан самый большой?',
        answers: [
          'Атлантический',
          'Индийский',
          'Тихий',
          'Северный Ледовитый',
        ],
        correct: 2,
      },
      {
        text: 'На каком континенте находится пустыня Сахара?',
        answers: ['Азия', 'Африка', 'Австралия', 'Южная Америка'],
        correct: 1,
      },
      {
        text: 'Какая гора самая высокая в мире?',
        answers: ['К2', 'Эверест', 'Килиманджаро', 'Эльбрус'],
        correct: 1,
      },
    ],
  },
  {
    id: '2',
    title: 'IT и программирование',
    icon: '💻',
    description: 'HTML, CSS, JavaScript и основы React',
    accent: '#0f766e',
    timeLimitMinutes: 4,
    questions: [
      {
        text: 'Что означает HTML?',
        answers: [
          'High Text Language',
          'Hyper Text Markup Language',
          'Hyper Transfer Protocol',
          'Home Tool Language',
        ],
        correct: 1,
      },
      {
        text: 'Какой язык используется для стилей сайта?',
        answers: ['HTML', 'JavaScript', 'Python', 'CSS'],
        correct: 3,
      },
      {
        text: 'Что выведет alert(typeof null)?',
        answers: ['null', 'undefined', 'object', 'number'],
        correct: 2,
      },
      {
        text: 'Какой фреймворк использует React?',
        answers: ['Angular', 'Vue', 'jQuery', 'Не фреймворк, а библиотека'],
        correct: 3,
      },
    ],
  },
  {
    id: '3',
    title: 'Киноман',
    icon: '🎬',
    description: 'Фильмы, актеры и режиссеры',
    accent: '#be123c',
    timeLimitMinutes: 6,
    questions: [
      {
        text: 'Кто сыграл Джона Уика?',
        answers: ['Том Круз', 'Киану Ривз', 'Брэд Питт', 'Джейсон Стэйтем'],
        correct: 1,
      },
      {
        text: 'Как называется фильм про кольцо, которое нужно уничтожить?',
        answers: [
          'Хоббит',
          'Гарри Поттер',
          'Властелин колец',
          'Хроники Нарнии',
        ],
        correct: 2,
      },
      {
        text: "Кто режиссёр фильма 'Интерстеллар'?",
        answers: [
          'Квентин Тарантино',
          'Кристофер Нолан',
          'Джеймс Кэмерон',
          'Дэвид Финчер',
        ],
        correct: 1,
      },
    ],
  },
]

export function findQuizById(id: string) {
  return quizzes.find((quiz) => quiz.id === id) ?? quizzes[0]
}
