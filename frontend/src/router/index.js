import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../components/HomeView.vue'
import JoinPage from '../views/JoinPage.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeView },
  { path: '/join', name: 'Join', component: JoinPage },
  { path: '/:pathMatch(.*)*', redirect: '/' }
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
