import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/Home/HomeView.vue'
import MarketView from '../views/Market/MarketView.vue'
import ProductView from '../views/Product/ProductView.vue'
import FavoritesView from '../views/Favorites/FavoritesView.vue'
import CartView from '../views/Cart/CartView.vue'
import OrdersView from '../views/Orders/OrdersView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/market', name: 'market', component: MarketView, meta: { title: 'Каталог' } },
    { path: '/product/:id', name: 'product', component: ProductView, props: true },
    { path: '/favorites', name: 'favorites', component: FavoritesView, meta: { title: 'Избранное' } },
    { path: '/cart', name: 'cart', component: CartView, meta: { title: 'Корзина' } },
    { path: '/orders', name: 'orders', component: OrdersView, meta: { title: 'Заказы' } },
    { path: '/:other(.*)*', redirect: '/' }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    // Фильтры меняют только query, прыгать наверх не нужно
    return to.path === from.path ? false : { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title}, Nomad Düken` : 'Nomad Düken'
})

export default router
