import { createPinia } from 'pinia'
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './app/router'
import { initializeTheme } from './services/preferences/theme-preference'
import './style.css'

initializeTheme()

createApp(App).use(createPinia()).use(router).mount('#app')
