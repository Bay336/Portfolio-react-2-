import './Socials.scss'
import { VscGithub } from "react-icons/vsc";
import { LiaVk } from "react-icons/lia";
import { LuMail } from "react-icons/lu";
// ИМПОРТ: Подключаем централизованный файл данных
import siteData from '../../siteData'; 

const Socials = () => {
  // Достаем актуальные ссылки из объекта socials
  const { vk, github, mail } = siteData.socials;

  // Динамически формируем массив данных, сохраняя компоненты иконок
  const socialLinks = [
    { id: 1, name: 'VK', url: vk, icon: null, component: LiaVk },
    { id: 2, name: 'GitHub', url: github, icon: null, component: VscGithub },
    { id: 3, name: 'Mail', url: mail, icon: null, component: LuMail },
  ];

  return (
    <div className="socials">
      {socialLinks.map((link) => {
        const IconComponent = link.component; 
        
        return (
          <a
            key={link.id}
            className="socials__link"
            href={link.url}
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label={link.name}
          >
            {IconComponent ? (
              <IconComponent className="socials__icon" />
            ) : (
              <img className="socials__icon" src={link.icon} alt={link.name} />
            )}
          </a>
        );
      })}
    </div>
  )
}

export default Socials;
