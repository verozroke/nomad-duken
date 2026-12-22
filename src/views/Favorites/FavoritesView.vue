<template>
  <div class="page">
    <h1>Избранное</h1>
    <div v-if="favorites.items.length" class="products products--four favorites">
      <ItemCard v-for="product in favorites.items" :key="product.id" :product="product" />
    </div>
    <div v-else class="empty">
      <p>Здесь пока пусто. Нажмите на сердечко у украшения, и оно появится на этой странице.</p>
      <v-btn color="primary" to="/market">В каталог</v-btn>
    </div>
  </div>
</template>

<script setup>
import ItemCard from '@/components/item/ItemCard.vue'
import { useFavoritesStore } from '@/stores/favorites'

const favorites = useFavoritesStore()
</script>

<style scoped>
.favorites {
  margin-top: 24px;
}
</style>
