import './Logo.scss'
import clsx from 'clsx'
// 1. Импортируем изображение (укажи правильный путь к твоему файлу)
import logoImg from '../../assets/images/favicon.webp' 

const Logo = (props) => {
  const {
    className,
    title = 'Логотип',
    
  } = props

  return (
    <a
      className={clsx('logo', className)}
      href="/"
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
    </a>
  )
}

export default Logo
