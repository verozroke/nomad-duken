<template>
  <div class="filters">
    <fieldset v-for="group in groups" :key="group.key">
      <legend>{{ group.title }}</legend>
      <div class="filters__options">
        <button
          v-for="option in group.options"
          :key="option.id"
          type="button"
          :aria-pressed="query[group.key] === option.id"
          @click="$emit('pick', group.key, query[group.key] === option.id ? undefined : option.id)"
        >
          <span v-if="option.color" class="filters__stone" :style="{ background: option.color }"></span>{{ option.title }}
        </button>
      </div>
    </fieldset>
  </div>
</template>

<script setup>
import { brands, categories, metals, stones } from '@/data/products'
import { prices } from '@/utils/filter'

defineProps({ query: { type: Object, required: true } })
defineEmits(['pick'])

const groups = [
  { key: 'category', title: 'Украшение', options: categories },
  { key: 'stone', title: 'Камень', options: stones },
  { key: 'metal', title: 'Металл', options: metals },
  { key: 'price', title: 'Цена', options: prices },
  { key: 'brand', title: 'Бренд', options: brands }
]
</script>

<style lang="scss" scoped>
.filters {
  display: grid;
  gap: 24px;

  fieldset {
    min-width: 0;
    border: 0;
  }
  legend {
    margin-bottom: 8px;
    font-family: var(--head);
    font-size: 18px;
  }
  &__options {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    padding: 0 14px;
    border: 1px solid #a9a7a2;
    background: #fff;
    font-size: 15px;
    &:hover {
      border-color: var(--ink);
    }
    &[aria-pressed='true'] {
      border-color: var(--ink);
      background: var(--ink);
      color: #fff;
    }
  }
  &__stone {
    width: 16px;
    height: 16px;
    border: 1px solid #8d9296;
    border-radius: 50%;
  }
}
</style>
