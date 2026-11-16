# UPagination Pagination

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Page navigation with total count, page size, controlled page, ellipsis and disabled state.

- Category：Navigation
- Since：0.1.0
- Repository：[UiloOrg/kit-pagination](https://github.com/UiloOrg/kit-pagination)

## Install

```bash
pnpm add @uilo/kit-pagination
```

## Usage

```vue
<script setup lang="ts">
import { ref } from 'vue';

import { UPagination } from '@uilo/kit-pagination';

const page = ref(4);
</script>

<template>
  <UPagination
    v-model="page"
    :total="120"
    :page-size="10"
    label="Pagination"
    prev-label="Previous"
    next-label="Next"
  />
</template>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage

## API

### Props

| Prop            | Type      | Default                     | Description                                          |
| --------------- | --------- | --------------------------- | ---------------------------------------------------- |
| `total`         | `number`  | `—`                         | Total number of items.                               |
| `pageSize?`     | `number`  | `10`                        | Items per page.                                      |
| `modelValue?`   | `number`  | `—`                         | Current page, starting at 1.                         |
| `siblingCount?` | `number`  | `1`                         | Page buttons shown on each side of the current page. |
| `disabled?`     | `boolean` | `false`                     | Whether pagination is disabled.                      |
| `label?`        | `string`  | `—`                         | Accessible name for the navigation landmark.         |
| `prevLabel?`    | `string`  | `内置“上一页”（随 locale）` | Accessible name for the previous button.             |
| `nextLabel?`    | `string`  | `内置“下一页”（随 locale）` | Accessible name for the next button.                 |

### Events

| Event               | Payload          | Description                    |
| ------------------- | ---------------- | ------------------------------ |
| `update:modelValue` | `[page: number]` | Emitted when the page changes. |
| `change`            | `[page: number]` | Emitted when the page changes. |

### Slots

| Slot   | Description              |
| ------ | ------------------------ |
| `prev` | Previous button content. |
| `next` | Next button content.     |
