import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ErrorBoundary } from 'react-error-boundary';

// Импорт страниц
import Home from './pages/Home/Home'
import Projects from './pages/Proects/Projects'
import ProjectDetail from '../src/pages/ProjectDetail/ProjectDetail'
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
        <Route path="/projects" element={<Projects />} />
         {/* Динамическая страница проекта. :id — это параметр */}
        <Route path="/projects/:id" element={<ProjectDetail />} />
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
