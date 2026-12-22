<template>
  <footer class="footer">
    <div class="footer__inner">
      <strong class="footer__name">Nomad Düken</strong>
      <nav aria-label="Разделы">
        <router-link v-for="item in links" :key="item.to" :to="item.to">{{ item.title }}</router-link>
      </nav>
      <p>Демо-магазин: мастерские, товары и цены вымышлены, оплаты нет. Корзина и заказы хранятся только в вашем браузере.</p>
    </div>
  </footer>
</template>

<script setup>
const links = [
  { title: 'Каталог', to: '/market' },
  { title: 'Избранное', to: '/favorites' },
  { title: 'Корзина', to: '/cart' },
  { title: 'Мои заказы', to: '/orders' }
]
</script>

<style scoped lang="scss">
.footer {
  background: var(--ink);
  color: #fff;
  &__inner {
    max-width: 1280px;
    margin: 0 auto;
    padding: 32px 16px 40px;
  }
  &__name {
    font: 24px/1 var(--logo);
  }
  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0 24px;
    margin: 12px 0;
  }
  a {
    display: flex;
    align-items: center;
    min-height: 44px;
    &:hover {
      text-decoration: underline;
    }
  }
  p {
    max-width: 560px;
    font-size: 14px;
    color: #b6babd;
  }
}
@media (min-width: 760px) {
  .footer__inner {
    padding: 40px 32px 48px;
  }
}
</style>
