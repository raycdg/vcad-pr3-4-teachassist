import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Groups from '../views/Groups.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/groups', component: Groups },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
