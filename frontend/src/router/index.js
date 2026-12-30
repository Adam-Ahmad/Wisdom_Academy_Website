import { createRouter, createWebHistory } from 'vue-router'
import App from '../App.vue'
import JoinPage from '../views/JoinPage.vue'

const routes = [
  {
    path: '/',
    component: App,
    children: [
      { path: '', name: 'Home', component: () => import('../components/HomeView.vue') },
      { path: 'join', name: 'Join', component: JoinPage }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  }
})

export default router