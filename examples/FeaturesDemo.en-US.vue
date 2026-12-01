<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(3);
const pageSize = ref(20);
</script>

<template>
  <UPagination
    v-model="page"
    v-model:page-size="pageSize"
    :total="400"
    :page-sizes="[10, 20, 50]"
    size="sm"
    layout="total, sizes, prev, pager, next"
  />
</template>
