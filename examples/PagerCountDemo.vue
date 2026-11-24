<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(10);
</script>

<template>
  <UPagination v-model="page" :page-count="50" :pager-count="11" />
</template>
