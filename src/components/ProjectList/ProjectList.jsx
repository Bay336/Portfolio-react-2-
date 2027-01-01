import { Link } from 'react-router-dom';
import useReveal from '../../hooks/useReveal.js';
import useTilt from '../../hooks/useTilt.js';
import { projectListData } from './projectListData';
import Header from '../Header/Header.jsx';

// Импорты картинок
import portfolioImg from '../../assets/images/project-1.webp';
import hauseImg from '../../assets/images/pr-1.webp';
import platformImg from '../../assets/images/projects/pr-3.webp';
import medioImg from '../../assets/images/projects/pr-4.webp';

import './ProjectList.scss';

const projectImages = [
  portfolioImg,
  hauseImg,
  platformImg,
  medioImg,
];

function ProjectCard({ project, image }) {
  const tiltRef = useTilt(20); // эффект 3D-наклона при наведении курсора

  return (
    <article className="projects__content-card glass reveal" ref={tiltRef}>
      <div className="projects__content-card-thumb">
        <img src={image} alt={project.title} loading="lazy" />
      </div>
      <div className="projects__content-card-body">
        <h3>{project.title}</h3>
        <p className="projects__card-subtitle">
          {project.shortDesc || project.description}
        </p>
        {/* Ссылка ведёт на /projects/имя-проекта */}
        <Link
          className="projects__content-card-link"
          to={`/projects/${project.slug}`}
        >
          Подробнее <span className="arrow">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function ProjectList() {
  const ref = useReveal();

  return (
    <>
      <Header />
      <div className="projects__content container">
        <div ref={ref}>
          <h1>Проекты</h1>
          <h3>Избранные работы, которыми я горжусь</h3>

          <div className="projects__content-grid">
            {projectListData.map((p, index) => (
              <ProjectCard
                key={p.slug || p.title || index}
                project={p}
                image={projectImages[index] || platformImg}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

