<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(3);
</script>

<template>
  <div class="small">
    <UPagination v-model="page" :total="50" size="sm" />
    <UPagination v-model="page" :total="50" size="sm" variant="background" />
  </div>
</template>

<style scoped>
.small {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--uilo-space-3);
}
</style>
