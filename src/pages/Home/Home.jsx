import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header';
import { homeData } from './homeData';
import './Home.scss';

const Home = () => {
  const { badge, paragraphs } = homeData;
  const words = (paragraphs[0] || '').trim().split(/\s+/);

  return (
    <div id="about" className="home">
      <Header />

      <div className="home__content container">
        <span className="home__badge">{badge}</span>

        <h1 className="home__title">
          {words.length >= 3 ? (
            <>
              {words.slice(0, -2).join(' ')}
              <br />
              <span className="gradient-text">{words[words.length - 2]}</span>
              <br />
              <span className="gradient-text-2">{words[words.length - 1]}</span>
            </>
          ) : (
            <span className="gradient-text">{paragraphs[0]}</span>
          )}
        </h1>

        <h3 className="home__subtitle">{paragraphs[1]}</h3>

        <div className="home__actions">
          <Link to="./projects" className="home__btn-primary">
            Смотреть проекты ↗
          </Link>
          <Link to="./contacts" className="home__btn-outline">
            ✉ Связаться
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;


