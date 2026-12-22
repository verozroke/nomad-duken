<template>
  <div class="page">
    <h1>Корзина</h1>
    <div v-if="!cart.items.length" class="empty">
      <p>Корзина пуста.</p>
      <v-btn color="primary" to="/market">В каталог</v-btn>
    </div>
    <div v-else class="cart">
      <ul class="cart__lines">
        <li v-for="item in cart.items" :key="item.id + item.size" class="line">
          <router-link :to="`/product/${item.id}`" class="line__picture"><img :src="picture(item.id)" alt="" width="400" height="400" /></router-link>
          <div>
            <router-link :to="`/product/${item.id}`"><h2 class="line__title">{{ item.product.title }}</h2></router-link>
            <p class="line__type">{{ item.product.type }}<template v-if="item.size">, размер {{ item.size }}</template></p>
          </div>
          <b class="line__price">{{ money(item.product.price * item.count) }}</b>
          <div class="line__controls">
            <ItemCount :value="item.count" :more="cart.left(item.id) > 0" @change="cart.change(item.id, item.size, $event)" />
            <button type="button" class="link" :aria-label="`Удалить «${item.product.title}»`" @click="remove(item)">Удалить</button>
          </div>
        </li>
      </ul>

      <v-form ref="form" class="checkout" validate-on="submit lazy" @submit.prevent="submit">
        <h2>Оформление</h2>
        <v-text-field v-model="customer.name" label="Имя и фамилия" autocomplete="name" :rules="[required('Введите имя')]" />
        <v-text-field v-model="customer.phone" label="Телефон" type="tel" autocomplete="tel" placeholder="+7 700 000 00 00" :rules="[required('Введите телефон'), isPhone]" />

        <fieldset class="checkout__delivery">
          <legend>Доставка</legend>
          <label v-for="item in deliveries" :key="item.id" :class="{ chosen: delivery === item }">
            <input v-model="delivery" type="radio" name="delivery" :value="item" />
            <span>{{ item.title }}<small>{{ item.text }}</small></span>
            <span>{{ deliveryPrice(item, cart.total) ? money(deliveryPrice(item, cart.total)) : 'Бесплатно' }}</span>
          </label>
        </fieldset>
        <v-text-field v-if="delivery.needsAddress" v-model="customer.address" label="Город, улица, дом" autocomplete="street-address" :rules="[required('Введите адрес')]" />
        <v-textarea v-model="customer.comment" label="Комментарий, если нужен" rows="2" auto-grow />

        <dl class="checkout__sum">
          <div><dt>Товары, {{ cart.count }} шт.</dt><dd>{{ money(cart.total + cart.saved) }}</dd></div>
          <div v-if="cart.saved"><dt>Скидка</dt><dd>−{{ money(cart.saved) }}</dd></div>
          <div><dt>Доставка</dt><dd>{{ shipping ? money(shipping) : 'Бесплатно' }}</dd></div>
          <div class="checkout__total"><dt>Итого</dt><dd>{{ money(cart.total + shipping) }}</dd></div>
        </dl>
        <p v-if="cart.total < FREE_DELIVERY_FROM && delivery.price" class="checkout__hint">До бесплатной доставки не хватает {{ money(FREE_DELIVERY_FROM - cart.total) }}</p>
        <v-btn type="submit" color="primary" size="large" block>Оформить заказ</v-btn>
        <p class="checkout__hint">Это демо: платить не нужно, заказ никуда не уходит и сохранится только в вашем браузере.</p>
      </v-form>
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref, shallowRef } from 'vue'
import { useRouter } from 'vue-router'
import ItemCount from '@/components/item/ItemCount.vue'
import { FREE_DELIVERY_FROM, deliveries, deliveryPrice, useCartStore } from '@/stores/cart'
import { useNoticeStore } from '@/stores/notice'
import { useOrdersStore } from '@/stores/orders'
import { money, normalizePhone, picture } from '@/utils/format'

const cart = useCartStore()
const orders = useOrdersStore()
const notice = useNoticeStore()
const router = useRouter()

const form = ref(null)
const customer = reactive({ name: '', phone: '', address: '', comment: '' })
const delivery = shallowRef(deliveries[0])
const shipping = computed(() => deliveryPrice(delivery.value, cart.total))

const required = (message) => (value) => !!value?.trim() || message
const isPhone = (value) => !!normalizePhone(value) || 'Нужен казахстанский номер, например +7 700 000 00 00'

function remove({ id, size, product }) {
  cart.remove(id, size)
  notice.show(`«${product.title}» убрали из корзины`)
}

async function submit() {
  const { valid } = await form.value.validate()
  if (!valid) return
  const number = orders.create({
    name: customer.name.trim(),
    phone: normalizePhone(customer.phone),
    delivery: delivery.value.title,
    address: delivery.value.needsAddress ? customer.address.trim() : '',
    comment: customer.comment.trim(),
    lines: cart.items.map(({ id, size, count, product }) => ({ id, size, count, title: product.title, price: product.price })),
    shipping: shipping.value,
    total: cart.total + shipping.value
  })
  cart.clear()
  router.push({ name: 'orders', query: { done: number } })
}
</script>

<style lang="scss" scoped>
.cart {
  display: grid;
  gap: 40px;
  margin-top: 16px;
}
.line {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 8px 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--line);
  &__picture {
    grid-row: span 3;
    align-self: start;
    padding: 6px;
    background: var(--paper);
    img {
      width: 100%;
      height: auto;
    }
  }
  &__title {
    font-size: 20px;
  }
  &__type {
    font-size: 15px;
    color: var(--muted);
  }
  &__price {
    font-weight: 500;
  }
  &__controls {
    grid-column: 2;
    display: flex;
    align-items: center;
    gap: 16px;
  }
}
.checkout {
  > h2 {
    margin-bottom: 16px;
    font-size: 26px;
  }
  :deep(.v-input) {
    margin-bottom: 6px;
  }
  &__delivery {
    margin-bottom: 20px;
    border: 0;
    legend {
      margin-bottom: 8px;
      font-weight: 500;
    }
    label {
      display: grid;
      grid-template-columns: 20px 1fr auto;
      align-items: center;
      gap: 12px;
      min-height: 64px;
      padding: 8px 12px;
      border: 1px solid #a9a7a2;
      cursor: pointer;
      & + label {
        margin-top: 8px;
      }
      &.chosen {
        border-color: var(--ink);
        box-shadow: inset 0 0 0 1px var(--ink);
      }
    }
    input {
      width: 20px;
      height: 20px;
      accent-color: var(--ink);
    }
    small {
      display: block;
      font-size: 14px;
      color: var(--muted);
    }
  }
  &__sum {
    margin: 8px 0 16px;
    div {
      display: flex;
      justify-content: space-between;
      padding: 4px 0;
    }
  }
  &__total {
    margin-top: 8px;
    border-top: 1px solid var(--line);
    font-size: 20px;
    font-weight: 500;
  }
  &__hint {
    margin: 12px 0;
    font-size: 14px;
    color: var(--muted);
  }
}
@media (min-width: 900px) {
  .cart {
    grid-template-columns: 1fr 420px;
    align-items: start;
    gap: 64px;
  }
  .line {
    grid-template-columns: 120px 1fr auto;
    &__picture {
      grid-row: span 2;
    }
    &__controls {
      grid-column: 2 / -1;
    }
  }
  .checkout {
    padding: 28px;
    background: var(--paper);
    label {
      background: #fff;
    }
    :deep(.v-field) {
      background: #fff;
    }
  }
}
</style>
