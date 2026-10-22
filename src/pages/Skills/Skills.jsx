
import Header from '../../components/Header/Header'
import { useState } from 'react'
import Button from '../../components/Button/Button'
import './Skills.scss'

const skillsData = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 80 },
      { name: 'HTML5/CSS/JS', level: 90 },
      { name: 'Vite', level: 85 },
      { name: 'Адаптивная вёрстка', level: 90 },
    ],
  },
  {
    category: 'Инструменты и процессы',
    items: [
      { name: 'Git / GitHub', level: 85 },
      { name: 'npm/php', level: 70 },
      { name: 'Figma / Wordpress', level: 70 },
    ],
  },
  {
    category: 'Дополнительно',
    items: [
      { name: 'Монтаж слайд‑шоу и фотоисторий', level: 90 },
      { name: 'Графический дизайн: создание логотипов', level: 80 },
    ],
  },
];

const Skills =() => {
  // Опционально: можно сделать переключение «подробно/кратко»
  const [showDetails, setShowDetails] = useState(true);

  return (
   <div className='skills'>
      <Header/>
      <main className='skills__content container'>
      <h1 className='skills__title'>Навыки</h1>
      <div className='skills__btn'>
        <Button 
            onClick={() => setShowDetails(!showDetails)}
          >
            {showDetails ? 'Свернуть детали' : 'Показать детали'}
        </Button>
      </div>
      {skillsData.map((group) => (
        <section className='skills__group' key={group.category}>
          <h3 className='skills__group-category'>{group.category}</h3>
          <div className='skills__group-item'>
            {group.items.map((skill) => (
              <div className='skills__group-name' key={skill.name}>
                <h3>{skill.name}</h3>
                <div className='skills__group-risk'>
                  <div
                    style={{
                      width: `${skill.level}%`,
                      height: '100%',
                      backgroundColor: '#007bff',
                      borderRadius: '4px',
                    }}
                  />
                </div>
                {showDetails && (
                  <span className='skills__group-procent'>{skill.level}%</span>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
      </main>
  </div>
  );
}

export default Skills;
