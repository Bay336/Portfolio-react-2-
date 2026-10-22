import './Socials.scss'
import vkIcon from '../../assets/images/socials/vk.svg' 
import GithubIcon from '../../assets/images/socials/github.svg'

const Socials = () => {
  // Выносим данные в массив для чистоты кода
  const socialLinks = [
    { id: 1, name: 'VK', url: 'https://vk.ru/club235349090', icon: vkIcon },
    { id: 2, name: 'GitHub', url: 'https://github.com/Bay336', icon: GithubIcon },
  ]

  return (
    <div className="socials">
      {socialLinks.map((link) => (
        <a
          key={link.id}
          className="socials__link"
          href={link.url}
          target="_blank" // Открывает в новой вкладке
          rel="noopener noreferrer" // Безопасность при открытии внешних ссылок
          aria-label={link.name}
        >
          <img className="socials__icon" src={link.icon} alt={link.name} />
        </a>
      ))}
    </div>
  )
}

export default Socials