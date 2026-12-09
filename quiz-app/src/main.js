import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { loadQuizLocale } from './assets/locales'

async function start() {
  const locale = await loadQuizLocale(navigator.language)
  createApp(App).provide('quizLocale', locale).use(router).mount('#app')
}

start().catch(error => {
  console.error('Could not load quiz data:', error)
  document.getElementById('app').textContent = 'The quiz could not load. Check your connection and reload the page.'
})
