<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const text = ref(3);
const plain = ref(3);
const background = ref(3);
const outline = ref(3);
</script>

<template>
  <div class="variants">
    <div class="variants__row">
      <span class="variants__label">Text</span>
      <UPagination v-model="text" :total="80" variant="text" />
    </div>
    <div class="variants__row">
      <span class="variants__label">Plain</span>
      <UPagination v-model="plain" :total="80" variant="plain" />
    </div>
    <div class="variants__row">
      <span class="variants__label">Filled</span>
      <UPagination v-model="background" :total="80" variant="background" />
    </div>
    <div class="variants__row">
      <span class="variants__label">Outline</span>
      <UPagination v-model="outline" :total="80" variant="outline" />
    </div>
  </div>
</template>

<style scoped>
.variants {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.variants__row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-3);
}

.variants__label {
  width: var(--uilo-size-48);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
