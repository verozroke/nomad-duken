<template>
  <div class="page">
    <h1>{{ done ? 'Спасибо, заказ оформлен' : 'Мои заказы' }}</h1>
    <p v-if="done" class="done">Номер заказа {{ done }}. В настоящем магазине дальше позвонил бы менеджер, здесь заказ просто сохранён в вашем браузере.</p>
    <div v-if="!orders.list.length" class="empty">
      <p>Заказов ещё не было.</p>
      <v-btn color="primary" to="/market">В каталог</v-btn>
    </div>
    <template v-else>
      <article v-for="order in orders.list" :key="order.number" class="order">
        <div class="order__head">
          <h2>№ {{ order.number }}</h2>
          <span>{{ date(order.date) }}</span>
          <b>{{ money(order.total) }}</b>
        </div>
        <ul>
          <li v-for="line in order.lines" :key="line.id + line.size">
            <img :src="picture(line.id)" alt="" width="400" height="400" />
            <span><router-link :to="`/product/${line.id}`">{{ line.title }}</router-link><template v-if="line.size">, размер {{ line.size }}</template></span>
            <span>{{ line.count }} × {{ money(line.price) }}</span>
          </li>
        </ul>
        <p>{{ order.delivery }}<template v-if="order.address">: {{ order.address }}</template>. {{ order.shipping ? `Доставка ${money(order.shipping)}` : 'Доставка бесплатно' }}.</p>
        <p>{{ order.name }}, {{ order.phone }}</p>
        <p v-if="order.comment">{{ order.comment }}</p>
      </article>
      <div class="actions">
        <v-btn color="primary" to="/market">Вернуться в каталог</v-btn>
        <button type="button" class="link" @click="asking = true">Удалить историю заказов</button>
      </div>
    </template>

    <v-dialog v-model="asking" max-width="420">
      <div class="ask">
        <h2>Удалить историю заказов?</h2>
        <p>Вернуть её не получится.</p>
        <div class="actions">
          <v-btn color="primary" @click="clear">Удалить</v-btn>
          <v-btn variant="outlined" @click="asking = false">Оставить</v-btn>
        </div>
      </div>
    </v-dialog>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useOrdersStore } from '@/stores/orders'
import { money, picture } from '@/utils/format'

const route = useRoute()
const router = useRouter()
const orders = useOrdersStore()
const asking = ref(false)

const done = computed(() => orders.list.find((order) => String(order.number) === route.query.done)?.number)
const date = (iso) => new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })

function clear() {
  orders.clear()
  asking.value = false
  router.replace('/orders')
}
</script>

<style lang="scss" scoped>
.done {
  max-width: 560px;
  margin-top: 12px;
}
.order {
  max-width: 760px;
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid var(--line);
  &__head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 16px;
    h2 {
      font-size: 24px;
    }
    span {
      color: var(--muted);
    }
    b {
      margin-left: auto;
      font-weight: 500;
    }
  }
  ul {
    margin: 12px 0;
  }
  li {
    display: grid;
    grid-template-columns: 56px 1fr auto;
    align-items: center;
    gap: 12px;
    padding: 6px 0;
    font-size: 15px;
  }
  img {
    width: 100%;
    height: auto;
    background: var(--paper);
  }
  a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
}
.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 24px;
  margin-top: 24px;
}
.ask {
  padding: 24px;
  background: #fff;
  h2 {
    font-size: 24px;
  }
}
</style>
