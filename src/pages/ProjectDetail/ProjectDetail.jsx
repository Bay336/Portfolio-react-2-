import { useParams, Link } from 'react-router-dom';

// 1. Импортируем все необходимые изображения
import projectImg1_1 from '../../assets/images/pr-1.webp';
import projectImg1_2 from '../../assets/images/pr-1-2.webp'; // второе фото для 1-го проекта

import projectImg2 from '../../assets/images/pr-2.webp';
import projectImg3_1 from '../../assets/images/pr-3.webp';
import projectImg3_2 from '../../assets/images/pr-3-2.webp';
import projectImg3_3 from '../../assets/images/pr-3-3.webp';
import './ProjectDetail.scss'

// 2. В моковых данных делаем поле images массивом
const fullProjectsData = [
  { 
    id: 1, 
    title: 'Лендинги, визитки, презентации продуктов, сайты-портфолио.', 
    images: [projectImg1_1, projectImg1_2], // Массив из двух картинок
    fullDesc: 'Если вы планируете создание собственного веб-ресурса, расскажите: для каких целей он создается и какой объем информации (товаров, статей) на нем планируется разместить?' 
  },
  { 
    id: 2, 
    title: 'Графический онлайн-редактор и Система управления контентом', 
    images: [projectImg2], // Массив из одной картинки
    fullDesc: 'Вёрстка по макету.Перенос дизайна из Figma на движок WordPress. Настройка админ-панели, чтобы владелец сайта мог легко менять тексты, добавлять новости и загружать картинки без знания кода. Добавление нужных функций: форм обратной связи, онлайн-чатов, систем оплаты, SEO-оптимизации и защиты от спама.' 
  },
  { 
    id: 3, 
    title: 'Трекер задач', 
    images: [projectImg3_1, projectImg3_2, projectImg3_3 ], // Массив из двух картинки
    fullDesc: 'Популярные программы для редактирования видео и динамических изображений, создания композиций, различных эффектов и анимации,' 
  },
];

const ProjectDetail = () => {
  const { id } = useParams();
  const project = fullProjectsData.find(p => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="container">
        <h2>Проект не найден 😢</h2>
        <Link to="/projects">Вернуться к списку проектов</Link>
      </div>
    );
  }

  return (
    <div className="project">
      <div className="project__content container">
        <Link className='project__content-btn' to="/projects">
          ← Назад к проектам
        </Link>
         <h1 className='project__content-title'>{project.title}</h1>
         {/* 3. Выводим галерею картинок */}
         {project.images && project.images.length > 0 && (
          <div className="project__content-gallery">
          {project.images.map((imgUrl, index) => (
            <div  className="project__content-img-wrapper" key={index}>
              <img 
                src={imgUrl} 
                loading="lazy" 
              />
            </div>
          ))}
        </div>
         )}
        <p className='project__contrnt-subtitle' >
          {project.fullDesc}
        </p>
      </div>
    </div>
  );
};

export default ProjectDetail;
