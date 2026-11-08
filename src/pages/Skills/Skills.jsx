
import Header from '../../components/Header/Header'
import { useState } from 'react'
import Button from '../../components/Button/Button'
import siteData from '../../siteData'

import './Skills.scss'

const Skills =() => {
  // Опционально: можно сделать переключение «подробно/кратко»
  const [showDetails, setShowDetails] = useState(true);
  const  skillsList  = siteData.skillsData || [];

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
      {skillsList.map((group) => (
        <section className='skills__group' key={group.category}>
          <h3 className='skills__group-category'>{group.category}</h3>
          <div className='skills__group-item'>
            {group.items.map((skill) => (
              <div className='skills__group-name' key={skill.name}>
                <h3>{skill.name}</h3>

              {/* Детализация: скрываем/показываем прогресс-бар в зависимости от стейта */}
                  {showDetails && (
                    <>
                      <div className='skills__group-risk'>
                        <div
                          style={{
                            width: `${skill.level}%`,
                            height: '100%',
                            backgroundColor: '#007bff',
                            borderRadius: '4px',
                            transition: 'width 0.3s ease' // Плавное появление полосы
                          }}
                        />
                      </div>
                      <span className='skills__group-procent'>{skill.level}%</span>
                      </>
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
