import { createRouter, createWebHistory } from 'vue-router'
import WomenView from '@/views/WomenView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/damas',
    },
    {
      path: '/damas',
      name: 'women',
      component: WomenView,
    },
    {
      path: '/caballeros',
      name: 'men',
      component: () => import('../views/MenView.vue'),
    },
  ],
})

export default router
