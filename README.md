# Portfolio (React + Vite + SCSS)

Персональное портфолио на React, Vite и SCSS с тёмной стеклянной темой, переливающимся градиентным фоном, плавными анимациями и раздельными файлами данных для каждого раздела.

## Структура проекта

Portfolio-react-2-/
├── public/
│   └── _redirects                  # Правило SPA-роутинга для Netlify
├── src/
│   ├── assets/
│   │   └── images/                 # Локальные превью проектов (.webp)
│   ├── components/
│   │   ├── BtnGitHub/
│   │   │   ├── BtnGitHub.jsx
│   │   │   └── BtnGitHub.scss
│   │   ├── Button/
│   │   │   ├── Button.jsx
│   │   │   ├── Button.scss
│   │   │   └── index.js
│   │   ├── CallbackModal/
│   │   │   ├── CallbackModal.jsx
│   │   │   └── CallbackModal.scss
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.scss
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── Header.scss
│   │   ├── Logo/
│   │   │   ├── Logo.jsx
│   │   │   └── Logo.scss
│   │   ├── Menu/
│   │   │   ├── Menu.jsx
│   │   │   └── Menu.scss
│   │   ├── ProjectInfo/
│   │   │   ├── ProjectInfo.jsx
│   │   │   └── ProjectInfo.scss
│   │   ├── ProjectList/
│   │   │   ├── ProjectList.jsx
│   │   │   ├── ProjectList.scss
│   │   │   └── projectListData.js  # Данные сетки карточек проектов
│   │   ├── ProjectPage/
│   │   │   ├── ProjectPage.jsx
│   │   │   ├── ProjectPage.scss
│   │   │   └── projectPageData.js  # Подробные данные страниц проектов
│   │   └── Socials/
│   │       ├── Socials.jsx
│   │       ├── Socials.scss
│   │       └── socialsData.js      # Ссылки на соцсети и почту
│   ├── hooks/
│   │   ├── useReveal.js
│   │   └── useTilt.js
│   ├── pages/
│   │   ├── Contacts/
│   │   │   ├── Contacts.jsx
│   │   │   ├── Contacts.scss
│   │   │   └── contactsData.js     # Данные страницы контактов
│   │   ├── Home/
│   │   │   ├── Home.jsx
│   │   │   ├── Home.scss
│   │   │   └── homeData.js         # Тексты и бейдж главной страницы
│   │   ├── NotFound/
│   │   │   ├── NotFound.jsx
│   │   │   └── NotFound.scss
│   │   └── Skills/
│   │       ├── Skills.jsx
│   │       ├── Skills.scss
│   │       └── skillsData.js       # Категории и уровни навыков
│   ├── styles/
│   │   ├── helpers/                # Миксины и функции (fluid, to-rem, hover)
│   │   ├── globals.scss            # Базовые стили, сетка и анимация фона
│   │   ├── imported.css            # Дополнительные стили и утилиты
│   │   ├── index.js                # Единая точка подключения стилей
│   │   └── variables.scss          # Цветовые переменные и градиенты
│   ├── App.jsx                     # Маршруты, ErrorBoundary и общий Footer
│   ├── App.scss
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
Используйте код с осторожностью

=======================================
Установка пакетов

npm install
npm install -D sass
npm install react-router-dom react-error-boundary clsx react-icons
Используйте код с осторожностью.

Дополнительно при необходимости:

npm list react react-dom
npm install -D @a1rth/css-normalize
Используйте код с осторожностью.
=============================
Обработка ошибок интерфейса и страница 404

В src/App.jsx приложение обёрнуто в ErrorBoundary из пакета react-error-boundary, а неизвестные маршруты (path="*") ведут на страницу NotFound:
jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';

function ErrorFallback({ error }) {
  return (
    <div role="alert" style={{ padding: '20px', color: 'red' }}>
      <h2>Что-то пошло не так в интерфейсе:</h2>
      <pre>{error.message}</pre>
    </div>
  );
}

const App = () => (
  <ErrorBoundary FallbackComponent={ErrorFallback}>
    <BrowserRouter>
      <Routes>
        {/* Маршруты приложения */}
      </Routes>
    </BrowserRouter>
  </ErrorBoundary>
);
==============================

Иконки в React

Вместо отдельных файлов картинок используются компоненты из react-icons:
jsx
import { FaGithub, FaTelegramPlane } from 'react-icons/fa';
import { SiMax } from 'react-icons/si';

<FaGithub size={24} />
<FaTelegramPlane size={24} />
<SiMax size={24} />

=================================
Оптимизация изображений

1. Конвертируйте скриншоты в формат .webp (например, через Squoosh или TinyPNG) с шириной 1280–1920px и сохраните в src/assets/images/.
2. Для карточек ниже первого экрана используйте loading="lazy" и заранее задавайте пропорции (aspect-ratio), чтобы вёрстка не прыгала при загрузке.
3. Для главного изображения в верхней части страницы проекта задавайте приоритетную загрузку:
jsx
<img
  src={imgUrl}
  alt={`${project.title} скриншот ${index + 1}`}
  loading={index === 0 ? 'eager' : 'lazy'}
  fetchPriority={index === 0 ? 'high' : 'low'}
/>
===================================
Сборка и деплой на Netlify
Первая публикация через CLI

npm install -g netlify-cli
netlify login
netlify sites:create
npm run build
netlify deploy --dir=dist
netlify deploy --dir=dist --prod
Используйте код с осторожностью.
• Если команда netlify deploy сообщает, что репозиторий ещё не привязан к проекту на Netlify (You don't have any projects yet), сначала выполните netlify sites:create.
• При ручной загрузке папки dist/ через Netlify Drop в её корне должны лежать index.html, _redirects и папка assets/ без лишней вложенной директории.

Обновление уже опубликованного сайта

npm run build
netlify deploy --dir=dist --prod