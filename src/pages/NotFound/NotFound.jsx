import { Link } from 'react-router-dom';
import './NotFound.scss';

const NotFound = () => {
  return (
    <div className="not-found">
      <div className="not-found__card">
        <h1 className="not-found__code">404</h1>
        <p className="not-found__text">
          Ой! Страница, которую вы ищете, не существует.
        </p>
        <Link to="/" className="not-found__link">
          Вернуться на главную
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
