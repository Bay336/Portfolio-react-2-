import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Если выгружаете на GitHub Pages, замените 'repo-name' на имя вашего репозитория.
  // Если выгружаете на Vercel, Netlify или свой домен (хостинг), оставьте просто '/'
  base: '/', 
})
