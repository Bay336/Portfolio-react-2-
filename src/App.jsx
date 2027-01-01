import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';

// Импорт страниц
import Home from './pages/Home/Home';
import Projects from './pages/Projects/Projects';
import ProjectList from './components/ProjectList/ProjectList';
import ProjectPage from './components/ProjectPage/ProjectPage';
import Skills from './pages/Skills/Skills';
import Contacts from './pages/Contacts/Contacts';
import NotFound from './pages/NotFound/NotFound';
import Footer from './components/Footer/Footer';

// Импорт общих стилей
import './App.scss';

function ErrorFallback({ error }) {
  return (
    <div role="alert" style={{ padding: '20px', color: 'red' }}>
      <h2>Что-то пошло не так в интерфейсе:</h2>
      <pre>{error.message}</pre>
    </div>
  );
}

const App = () => {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <BrowserRouter>
        <div id="top" className="app">
          <div className="app__main">
            <Routes>
              <Route path="/" element={<Home />} />

              <Route path="/projects" element={<Projects />}>
                <Route index element={<ProjectList />} />
                <Route path=":slug" element={<ProjectPage />} />
              </Route>

              <Route path="/skills" element={<Skills />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>

          <Footer />
        </div>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;



/* видео №4 */
