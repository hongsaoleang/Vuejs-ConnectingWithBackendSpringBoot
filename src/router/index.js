import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import Inventory from '@/views/Inventory.vue'
import CreatePage from '@/views/CreatePage.vue'
import UpdatePage from '@/views/UpdatePage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/inventory', component: Inventory },
    { path: '/add', component: CreatePage },
    { path: '/edit/:id', component: UpdatePage },
  ],
})

export default router
