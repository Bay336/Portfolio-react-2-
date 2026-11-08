import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ErrorBoundary } from 'react-error-boundary';

// Импорт страниц
import Home from './pages/Home/Home'
import Projects from './pages/Projects/Projects'
import ProjectList from './components/ProjectList/ProjectList'; // Импортируем новый список
import ProjectPage from './components/ProjectPage/ProjectPage';
import Skills from './pages/Skills/Skills';
import Contacts from './pages/Contacts/Contacts'
import NotFound from './pages/NotFound/NotFound' // страница 404


// Импорт общих стилей, если есть
import './App.scss'




// Простая заглушка, которая покажется вместо упавшего интерфейса - 404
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
      <Routes>
        <Route path="/" element={<Home />} />
          
      {/* Главный маршрут для проектов */}
          <Route path="/projects" element={<Projects />}>
            {/* Когда мы просто на /projects, показываем сетку карточек */}
            <Route index element={<ProjectList />} />
            {/* Когда перешли в конкретный проект (например, /projects/editor) */}
            <Route path=":slug" element={<ProjectPage />} />
          </Route>


        <Route path="/skills" element={<Skills />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="*" element={<NotFound />} /> 
       
      </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  )
}

export default App


/* видео №4 */
