
import { Link, useParams } from 'react-router-dom';
import imgPr1 from '../../assets/images/projects/pr-1.webp' 
import imgPr2 from '../../assets/images/projects/pr-2.webp' 
import imgPr3 from '../../assets/images/projects/pr-3.webp' 
import imgPr4 from '../../assets/images/projects/pr-4.webp' 
import ProjectInfo from '../ProjectInfo/ProjectInfo';
import BtnGitHub from '../btnGitHub/BtnGitHab';
// ИМПОРТ: Подтягиваем обновленный массив из файла данных
import siteData from '../../siteData.js'; 

import './ProjectPage.scss';
const projects = siteData.projects; 

const imagePr = [
  imgPr1,
  imgPr2,
  imgPr3,
  imgPr4
];


const TechTag = ({ text }) => <span className='tag'>{text}</span>;

const ResultItem = ({ title, desc }) => (
  <div className='projects__resultItem'>
    <h4>{title}</h4>
    <p>{desc}</p>
  </div>
);

// 2. ИСПРАВЛЕНО: Убрали некорректный аргумент (descript), теперь это чистый компонент страницы
const ProjectPage = () => {
  const { slug } = useParams();

  
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className='container' style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2>Проект не найден 😢</h2>
        <Link to="/projects" className='projects__hero-btnSecondary' style={{ display: 'inline-block', marginTop: '20px' }}>
          Вернуться к списку проектов
        </Link>
      </div>
    );
  }

  const currentImage = imagePr[project.id - 1] || imgPr1;

  // Безопасно подтягиваем массивы строк (или пустые массивы по дефолту)

  return (
    <article className='projects__page '>
      <div className='projects__top container'>
        <Link className='projects__btn btn' to="/projects" style={{ display: 'inline-block', marginTop: '40px' }}>
          ← Назад к проектам
        </Link>
      </div>

      <header className='projects__header'>
        <div className='projects__hero container'>
          <div className='projects__hero-content'>
            <span className='projects__hero-role'>{project.role}</span>
            <h1 className='projects__hero-title'>{project.title}</h1>
            <p className='projects__hero-description'>{project.shortDesc}</p>
            
            <div className='projects__hero-tagsContainer'>
              {project.stack.map(tech => <TechTag key={tech} text={tech} />)}
            </div>

            <div className='projects__hero-actions'>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className='projects__hero-btnPrimary'>
                Живой сайт ↗
              </a>
              {/* Если в проекте есть кнопка на GitHub, то выводится  */}
              {project.githubUrl && (
                 <BtnGitHub />
              )}
             
             {/* <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className='projects__hero-btnSecondary'>
                Исходный код GitHub
              </a>
              */}
            </div>
          </div>
          
          <div className='projects__hero-heroPreview'>
            <div className='projects__hero-cardThumb'>
              <img src={currentImage} alt={project.title} loading="lazy" />
            </div>
          </div>
        </div>
      </header>

     <ProjectInfo
      projectDescription={project.detailedDesc} 
      features={project.features} 
     />
      
      <section className='projects__results container '>
          <h2 className='projects__sectionTitle'>Итоги проекта</h2>
          <div className='projects__resultsGrid'>
            <ResultItem title="98 / 100" desc="Показатель производительности в Google Lighthouse" />
            <ResultItem title="в 2.5 раза" desc="Увеличилась скорость загрузки по сравнению со старым сайтом" />
          </div>
      </section>
      
    </article>
  );
};

export default ProjectPage;

