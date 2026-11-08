import'./ProjectInfo.scss'

// Добавляем projectDescription в деструктуризацию пропсов
const ProjectInfo = ({ projectDescription }) => {
  
  return (
    <section className='projects__descript'>
      <div className='projects__content container'>
        <div className='projects__content-gridTwoCols'>
          <div>
            <h2>О проекте и задаче</h2>
            <div>
              {/* Проверяем, есть ли описание, и рендерим каждый пункт с новой строки */}
              {projectDescription && projectDescription.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div className='projects__content-featuresBlock'>
            <h3>Ключевой функционал:</h3>
            <ul>
              <li>Динамический рендеринг страниц на основе JSON из CMS.</li>
              <li>Кастомная дизайн-система, реализованная на SCSS переменных.</li>
              <li>Оптимизация изображений (Lazy loading, форматы WebP/Avif).</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectInfo;
