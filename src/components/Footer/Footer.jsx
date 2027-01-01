import { Link } from 'react-router-dom';
import Socials from '../Socials/Socials';
import './Footer.scss';

const footerLinks = [
  { label: 'Главная', to: '/' },
  { label: 'Навыки', to: '/skills' },
  { label: 'Проекты', to: '/projects' },
  { label: 'Контакты', to: '/contacts' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <p className="footer__desc">
            Frontend-разработка современных интерфейсов на React и SCSS.
          </p>
        </div>

        <nav className="footer__nav" aria-label="Навигация в подвале">
          {footerLinks.map((item) => (
            <Link key={item.to} to={item.to} className="footer__link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="footer__socials">
          <Socials />
        </div>
      </div>

      <div className="footer__bottom container">
        <p className="footer__copy">
          © {currentYear} Портфолио. Все права защищены.
        </p>
        <a href="#top" className="footer__up">
          Наверх ↑
        </a>
      </div>
    </footer>
  );
};

export default Footer;

