<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(3);
</script>

<template>
  <UPagination v-model="page" :total="200" size="sm" layout="prev, pager, next, ->, jumper" />
</template>
