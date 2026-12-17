<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const siblingMid = ref(10);
const siblingStart = ref(2);
const siblingEnd = ref(19);
const tailPage = ref(48);
const middlePage = ref(10);
const featurePage = ref(3);
const featureSize = ref(20);
const jumperPage = ref(5);
const disabledPage = ref(2);
</script>

<template>
  <section id="coverage" class="pagination-coverage">
    <div id="pg-sibling-mid">
      <UPagination
        v-model="siblingMid"
        :total="200"
        :page-size="10"
        :sibling-count="1"
        label="中部兄弟页码"
      />
    </div>
    <div id="pg-sibling-start">
      <UPagination
        v-model="siblingStart"
        :total="200"
        :page-size="10"
        :sibling-count="1"
        label="起始兄弟页码"
      />
    </div>
    <div id="pg-sibling-end">
      <UPagination
        v-model="siblingEnd"
        :total="200"
        :page-size="10"
        :sibling-count="1"
        label="末尾兄弟页码"
      />
    </div>
    <div id="pg-tail">
      <UPagination v-model="tailPage" :page-count="50" :pager-count="7" label="尾部折叠页码" />
    </div>
    <div id="pg-middle">
      <UPagination v-model="middlePage" :page-count="50" :pager-count="11" label="中部折叠页码" />
    </div>
    <div id="pg-layout">
      <UPagination
        v-model="featurePage"
        v-model:page-size="featureSize"
        :total="400"
        :page-sizes="[10, 20, 50]"
        size="sm"
        layout="total, sizes, prev, pager, next"
        label="完整布局分页"
      />
    </div>
    <div id="pg-jumper">
      <UPagination
        v-model="jumperPage"
        :total="200"
        :page-size="10"
        layout="prev, pager, next, jumper"
        label="跳转分页"
      />
    </div>
    <div id="pg-disabled">
      <UPagination v-model="disabledPage" :total="100" disabled label="禁用分页" />
    </div>
  </section>
</template>

<style scoped>
.pagination-coverage {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--uilo-space-3);
}
</style>
