<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const rounded = ref(3);
const circle = ref(3);
</script>

<template>
  <div class="shapes">
    <div class="shapes__row">
      <span class="shapes__label">Rounded</span>
      <UPagination v-model="rounded" :total="80" shape="rounded" />
    </div>
    <div class="shapes__row">
      <span class="shapes__label">Circle</span>
      <UPagination v-model="circle" :total="80" shape="circle" variant="background" />
    </div>
  </div>
</template>

<style scoped>
.shapes {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.shapes__row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
}

.shapes__label {
  width: calc(52 * var(--uilo-unit));
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
