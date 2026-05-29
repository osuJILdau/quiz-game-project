import type { HeaderProps } from '../types/componentProps'

export function Header({ currentScreen, onHome }: HeaderProps) {
  return (
    <header className="app-header">
      <nav className="nav">
        <button className="brand-button" type="button" onClick={onHome}>
          <span className="brand-mark">Q</span>
          <span>QuizMaster</span>
        </button>
        <div className="nav-actions" aria-label="Навигация">
          <button
            className={currentScreen === 'home' ? 'nav-link active' : 'nav-link'}
            type="button"
            onClick={onHome}
          >
            Главная
          </button>
        </div>
      </nav>
    </header>
  )
}
