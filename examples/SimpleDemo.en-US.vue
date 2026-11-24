<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(4);
</script>

<template>
  <div class="simple">
    <UPagination v-model="page" :total="120" simple />
    <p class="simple__hint">Simple mode only shows prev, page summary and next.</p>
  </div>
</template>

<style scoped>
.simple {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.simple__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
