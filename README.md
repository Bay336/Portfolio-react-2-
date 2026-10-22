# React + Vite
# Для работы устанвливаем пакеты :
    --- npm install
    --- npm install -D sass
    --- npm list react react-dom
    --- npm install react-error-boundary
    --- npm install react-router-dom
    --- npm install clsx
    --- npm install -D @a1rth/css-normalize  // на усматрение



###### ======= Для страници 404:
  в файле App.jsx  ===
1. Устанавливаем библтоьеку:
      npm install react-error-boundary
2. Импортируем:
      import { ErrorBoundary } from 'react-error-boundary';
3. Назначаем функциюи оброчиваем приложение в <ErrorBoundary></ErrorBoundary>:

      function ErrorFallback({ error }) {
        return (
          <div role="alert" style={{ padding: '20px', color: 'red' }}>
            <h2>Что-то пошло не так в интерфейсе:</h2>
            <pre>{error.message}</pre>
          </div>
        );

      const App() {
        return (
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <BrowserRouter>
              <Routes>
                {/* Ваши маршруты */}
              </Routes>
            </BrowserRouter>
          </ErrorBoundary>
        );
      }
=========================================

# Использование ИКОНОК В REACT:

💻 Альтернатива для React: готовые пакеты компонентов (Без скачивания файлов)
Чтобы не захламлять проект файлами картинок, в мире React принято устанавливать иконки в виде готовых npm-пакетов. Вы просто пишете одну команду в терминале и импортируете иконку как обычный тег.

Способ 1: Пакет react-icons (содержит GitHub, Telegram, Max)

Самая популярная библиотека. В ней есть всё, кроме VK (так как библиотека зарубежная).
1. Установка: npm i react-icons
2. Использование в коде:
jsx
import { FaGithub, FaTelegramPlane } from 'react-icons/fa' // Из раздела Font Awesome
import { SiMax } from 'react-icons/si' // Из раздела Simple Icons

// Внутри компонента:
<FaGithub size={24} />
<FaTelegramPlane size={24} />
<SiMax size={24} />