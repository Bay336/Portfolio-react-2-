# Деплой проекта Portfolio (React + Vite + SCSS)

Пошаговая инструкция по сборке, отправке изменений в GitHub и публикации сайта на Netlify.

## 1. Проверка перед сборкой

1. Убедитесь, что все зависимости установлены:
   ```bash
   npm install
   ```
2. Проверьте, что в компонентах не осталось ссылок на удалённый общий файл данных (например, `siteData`), и каждый раздел использует свой модуль данных:
   - `src/pages/Home/homeData.js`
   - `src/pages/Skills/skillsData.js`
   - `src/components/ProjectList/projectListData.js`
   - `src/components/ProjectPage/projectPageData.js`
   - `src/pages/Contacts/contactsData.js`
   - `src/components/Socials/socialsData.js`
3. Убедитесь, что в папке `public/` лежит файл `_redirects` для корректной работы маршрутов React Router (`/`, `/skills`, `/projects`, `/projects/:slug`, `/contacts`) при прямом открытии и обновлении страницы:
   ```text
   /* /index.html 200
   ```

## 2. Локальная сборка

Выполните продакшн-сборку Vite:

```bash
npm run build
```

Проверьте содержимое созданной папки `dist/`:

```text
dist/
├── assets/
├── index.html
└── _redirects
```

В корне `dist/` должны лежать `index.html`, `_redirects` и папка `assets/` без лишней вложенной директории.

## 3. Отправка изменений в GitHub (ветка `main`)

1. Проверьте список изменённых файлов (убедитесь, что в коммит не попадают временные папки и черновики):
   ```bash
   git status
   ```
2. Добавьте изменения в индекс, создайте коммит и отправьте в ветку `main`:
   ```bash
   git add -A
   git commit -m "Обновление стилей, компонентов и файлов данных"
   git push origin main
   ```
3. Если удалённая ветка `main` ушла вперёд, сначала подтяните изменения и повторите отправку:
   ```bash
   git pull --rebase origin main
   git push origin main
   ```

## 4. Публикация на Netlify через CLI

### Первичная настройка и деплой

1. Установите Netlify CLI глобально (на macOS/Linux при ошибке прав добавьте `sudo`):
   ```bash
   npm install -g netlify-cli
   ```
2. Авторизуйтесь в аккаунте Netlify:
   ```bash
   netlify login
   ```
3. Если проект ещё не создан на Netlify и команда деплоя выводит ошибку `You don't have any projects yet`, создайте сайт:
   ```bash
   netlify sites:create
   ```
4. Соберите проект и выгрузите тестовую версию:
   ```bash
   npm run build
   netlify deploy --dir=dist
   ```
5. После проверки тестовой ссылки опубликуйте сайт в продакшн:
   ```bash
   netlify deploy --dir=dist --prod
   ```

### Последующие обновления сайта

После любых правок в коде, стилях или файлах данных выполните две команды:

```bash
npm run build
netlify deploy --dir=dist --prod
```

## 5. Альтернатива: ручная загрузка через Netlify Drop

Если CLI не используется, загрузите папку `dist/` целиком в интерфейсе Netlify Drop после выполнения `npm run build`. Перед загрузкой убедитесь, что `index.html` и `_redirects` находятся непосредственно в корне `dist/`.
