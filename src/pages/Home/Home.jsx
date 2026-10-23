import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header'
import Button from '../../components/Button/Button'
import './Home.scss'

const Home = () => {
  return (
    <div id="about" className='home'>
      <Header />
     <div  className='home__content container'>
       <h1 className='home__title'>Привет, я Frontend Разработчик</h1>
       <h3 className='home__subtitle'>Создаю интерфейсы, которые делают жизнь людей проще и удобнее.    Специализируюсь на React и современном JavaScript.</h3>
      <Button>
        <Link to="./projects">Смотреть проекты</Link>
      </Button>
    </div>


    </div>
  )
}

export default Home

