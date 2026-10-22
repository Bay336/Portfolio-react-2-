import { useState } from 'react'; // 1. Импортируем useState
import { Link } from 'react-router-dom'; // <-- ВОТ ЭТОЙ СТРОЧКИ НЕ ХВАТАЛО!
import Header from '../../components/Header/Header';
import './projects.scss';

const mockprojects = [
  { id: 1, title: 'Верстка сайтов', desc: 'SPA на React, одностраничные и многостраничные сайты', link: '/projects/1' },
  { id: 2, title: 'Работа на Figma и Wordpress', desc: 'Добавление и редактирования контента. Настройка SEO', link: '/projects/2' },
  { id: 3, title: 'Слайд шоу', desc: 'Рассказ истории, презентация продукта или просто красиво показать фото.', link: '/projects/3' },
];

const Projects = () => {
  // 2. Создаем состояние для хранения ID активного проекта
  const [activeProjectId, setActiveProjectId] = useState(null);

  const handleLinkClick = (e, id) => {
    // e.preventDefault(); // Раскомментируйте, если ссылки не должны никуда переходить
    setActiveProjectId(id); // Запоминаем, какой проект активен
  };

  return (
    <div className='projects'>
      <Header />
      <section className='projects__wrapper container' id='projects'>
        <h1 className='projects__title'>Мои Проекты</h1>
        <div className='projects__cards'>
          {mockprojects.map(project => (
            <div className='projects__card' key={project.id}>
              <h3 className='projects__subtitle'>{project.title}</h3>
              <p className='projects__desc'>{project.desc}</p>
              
              {/* 3. Передаем клик и динамически добавляем класс projects__link--active */}
              <Link
                className={`projects__link ${activeProjectId === project.id ? 'projects__link--active' : ''}`}
                to={project.link}
                onClick={(e) => handleLinkClick(e, project.id)}
              >
                Подробнее <span className="projects__arrow">→</span>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;

 
 


