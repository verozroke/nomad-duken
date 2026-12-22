<script setup>
import HeaderVue from '@/components/HeaderVue.vue'
import FooterVue from '@/components/FooterVue.vue'
import { useNoticeStore } from '@/stores/notice'

const notice = useNoticeStore()
</script>

<template>
  <v-app>
    <header-vue />
    <main>
      <router-view v-slot="{ Component, route }">
        <transition name="routering" mode="out-in">
          <component :is="Component" :key="route.path"></component>
        </transition>
      </router-view>
    </main>
    <footer-vue />
    <v-snackbar v-model="notice.shown" :timeout="3500" color="primary" rounded="0">
      <span role="status">{{ notice.text }}</span>
      <template #actions>
        <v-btn v-if="notice.link" variant="text" :to="notice.link.to" @click="notice.shown = false">{{ notice.link.text }}</v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<style lang="scss">
main {
  flex: 1 1 auto;
  overflow-x: clip;
}

.routering {
  &-enter-from,
  &-leave-to {
    opacity: 0;
  }
  &-enter-active,
  &-leave-active {
    transition: opacity 0.15s ease;
  }
}
</style>
