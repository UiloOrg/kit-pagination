<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(5);
</script>

<template>
  <UPagination v-model="page" :total="200" :page-size="10" layout="prev, pager, next, jumper" />
</template>
