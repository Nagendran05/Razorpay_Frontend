import { createRouter, createWebHistory } from 'vue-router';
import Products from '@/views/Products.vue';
import Cart from '@/views/Cart.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
    redirect: 'products',
    },
    {
      path:'/products',
      component:Products
    },
    {
      path:'/cart',
      component:Cart
    }
  ],
})

export default router
