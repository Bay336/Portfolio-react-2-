import { Link } from 'react-router-dom';
import clsx from 'clsx'
// 1. Импортируем изображение (укажи правильный путь к твоему файлу)
import logoImg from '../../assets/images/logo.webp' 
import './Logo.scss'


const Logo = (props) => {
  const {
    className,
    title = 'Логотип',
  } = props

  return (
    <Link
      className={clsx('logo', className)}
      to="/"
      title={title}
      aria-label={title}
    >
      <img 
        className="logo__img" 
        src={logoImg} 
        // Для JPG обязательно пишем понятный alt, это важно для SEO
        alt={`Логотип компании ${title}`} 
        loading="lazy" 
      />
    </Link>
  )
}

export default Logo
