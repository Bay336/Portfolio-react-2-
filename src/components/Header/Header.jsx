import { useState } from 'react'
import Logo from '../Logo/Logo'
import Menu from '../Menu/Menu'
import Socials from '../Socials/Socials'
import './Header.scss'

const Header = () => {
  // Состояние для открытия/закрытия мобильного меню
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header">
      <div className="header__inner container">
        
        <div className="header__logo">
          <Logo />
        </div>
        
        {/* Добавляем класс активности, если menuOpen === true */}
        <nav className={`header__menu-wrapper ${isMenuOpen ? 'is-open' : ''}`}>
          <Menu />
        </nav>

        <div className="header__socials">
          <Socials />
        </div>

        {/* Кнопка Бургер (видна только на мобильных) */}
        <button 
          className={`header__burger ${isMenuOpen ? 'is-open' : ''}`}
          onClick={toggleMenu}
          aria-label="Открыть меню"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        
      </div>
    </header>
  )
}

export default Header
