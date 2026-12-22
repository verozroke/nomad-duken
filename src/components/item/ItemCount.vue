<template>
  <div class="count" role="group" aria-label="Количество">
    <button type="button" aria-label="Меньше" :disabled="value <= min" @click="$emit('change', -1)"><v-icon :icon="mdiMinus" size="20" /></button>
    <span aria-live="polite">{{ value }}</span>
    <button type="button" aria-label="Больше" :disabled="!more" @click="$emit('change', 1)"><v-icon :icon="mdiPlus" size="20" /></button>
  </div>
</template>

<script setup>
import { mdiMinus, mdiPlus } from '@mdi/js'

defineProps({ value: { type: Number, required: true }, min: { type: Number, default: 1 }, more: Boolean })
defineEmits(['change'])
</script>

<style lang="scss" scoped>
.count {
  display: inline-grid;
  grid-template-columns: 44px 36px 44px;
  align-items: center;
  border: 1px solid #8d9296;
  text-align: center;
  button {
    display: grid;
    place-items: center;
    height: 46px;
    border: 0;
    background: none;
    &:disabled {
      opacity: 0.3;
      cursor: default;
    }
  }
}
</style>
