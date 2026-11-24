<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(1);
</script>

<template>
  <div class="single">
    <p class="single__hint">Pagination hides automatically when data fits one page.</p>
    <UPagination v-model="page" :total="8" :page-size="10" hide-on-single-page />
  </div>
</template>

<style scoped>
.single {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-2);
}

.single__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}
</style>
