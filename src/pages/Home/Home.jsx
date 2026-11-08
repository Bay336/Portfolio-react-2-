import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header'
import Button from '../../components/Button/Button'
import siteData from '../../siteData';
import './Home.scss'


const Home = () => {
// Получаем безопасный доступ к полям из siteData
  const { paragraphs } = siteData.home;

  return (
    <div id="about" className='home'>
      <Header />
       <div  className='home__content container'>
        {/* Выводим первый абзац "Привет, я Frontend Разработчик" */}
        <h1 className='home__title'>{paragraphs[0]}</h1>
         {/* Выводим второй абзац (о специализации) */}
        <h3 className='home__subtitle'>{paragraphs[1]}</h3>
      <Button>
        <Link to="./projects">Смотреть проекты</Link>
      </Button>
      </div>
    </div>
  )
}

export default Home

