import { createApp } from 'vue'
import './css/main.scss'
import { createMemoryHistory, createRouter, type RouteRecordRaw } from 'vue-router'
import App from './App.vue'

import PageRoot from './pages/index.vue'
// import AboutView from './AboutView.vue'

const routes = [
  { path: '/', component: PageRoot },
] as RouteRecordRaw[]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

createApp(App).use(router).mount('#app')
