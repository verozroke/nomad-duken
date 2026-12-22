<template>
  <section class="home-contact-us">
    <h2 class="home__title">{{ links.length ? 'Свяжитесь с нами' : 'Доставка и уход' }}</h2>
    <div v-if="links.length" class="list">
      <v-btn v-for="link in links" :key="link.title" :href="link.href" target="_blank" rel="noopener" variant="outlined" size="large">
        {{ link.title }}
      </v-btn>
    </div>
    <v-expansion-panels class="answers" variant="accordion" theme="dark">
      <v-expansion-panel v-for="item in answers" :key="item.title" :title="item.title" :text="item.text" rounded="0" />
    </v-expansion-panels>
  </section>
</template>

<script setup>
import { FREE_DELIVERY_FROM, deliveries } from '@/stores/cart'
import { money } from '@/utils/format'

// Ссылки берутся из переменных VITE_INSTAGRAM, VITE_TELEGRAM, VITE_WHATSAPP
const links = [
  { title: 'Наш Instagram', href: import.meta.env.VITE_INSTAGRAM },
  { title: 'Наш Telegram', href: import.meta.env.VITE_TELEGRAM },
  { title: 'Наш WhatsApp', href: import.meta.env.VITE_WHATSAPP }
].filter((link) => link.href)

const answers = [
  {
    title: 'Как доставляете?',
    text: `${deliveries.map((item) => `${item.title} (${item.text}): ${item.price ? money(item.price) : 'бесплатно'}`).join('. ')}. От ${money(FREE_DELIVERY_FROM)} любая доставка бесплатная.`
  },
  {
    title: 'Как узнать размер кольца?',
    text: 'Размер равен внутреннему диаметру в миллиметрах. Измерьте кольцо, которое вам подходит: 18 мм внутри, значит 18-й размер. Для широких колец берите на размер больше.'
  },
  {
    title: 'Как ухаживать за серебром?',
    text: 'Протирайте мягкой сухой тканью и храните отдельно от других украшений. Снимайте перед душем и бассейном: бирюза и перламутр не любят воду, духи и чистящие пасты.'
  }
]
</script>

<style lang="scss" scoped>
.home-contact-us {
  padding-bottom: 72px;
}
.list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  padding: 0 16px 32px;
}
.answers {
  max-width: 760px;
  margin: 0 auto;
  padding: 0 16px;
  :deep(.v-expansion-panel) {
    background: #1c1d1f;
  }
  :deep(.v-expansion-panel-title) {
    min-height: 60px;
    font-size: 17px;
  }
  :deep(.v-expansion-panel-text__wrapper) {
    line-height: 1.6;
  }
}
</style>
