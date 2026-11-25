# UPagination Pagination

English | [简体中文](https://github.com/UiloOrg/kit-pagination/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Page navigation with layout composition, total count, page size selector, pager count, jump-to-page, plain/text/filled/outlined variants, circular buttons, simple mode and hide-on-single-page.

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
- `PagerCountDemo.vue`: Pager count
- `VariantDemo.en-US.vue`: Visual variants
- `ShapeDemo.en-US.vue`: Button shapes
- `SmallDemo.vue`: Small size
- `SimpleDemo.en-US.vue`: Simple mode
- `JumperDemo.vue`: Jump to page
- `AlignDemo.vue`: Right aligned jumper
- `FeaturesDemo.vue`: Full layout
- `SinglePageDemo.en-US.vue`: Hide on single page

## API

### Props

| Prop                | Type                | Default                     | Description                                                                                        |
| ------------------- | ------------------- | --------------------------- | -------------------------------------------------------------------------------------------------- |
| `total?`            | `number`            | `0`                         | Total number of items; use either this or pageCount.                                               |
| `pageCount?`        | `number`            | `—`                         | Total page count, takes precedence over total.                                                     |
| `pageSize?`         | `number`            | `10`                        | Items per page.                                                                                    |
| `modelValue?`       | `number`            | `—`                         | Current page, starting at 1.                                                                       |
| `pagerCount?`       | `number`            | `7`                         | Maximum number of page buttons before collapsing with ellipsis.                                    |
| `siblingCount?`     | `number`            | `—`                         | Page buttons on each side of the current page; overrides pagerCount.                               |
| `layout?`           | `string`            | `'prev, pager, next'`       | Comma separated layout: total, sizes, prev, pager, next, jumper, slot; items after -> align right. |
| `pageSizes?`        | `number[]`          | `[10, 20, 50]`              | Selectable page sizes.                                                                             |
| `size?`             | `PaginationSize`    | `'md'`                      | Size; falls back to the global config, then md.                                                    |
| `variant?`          | `PaginationVariant` | `'plain'`                   | Visual variant: plain, text-only, filled background or outlined.                                   |
| `shape?`            | `PaginationShape`   | `'rounded'`                 | Button shape: rounded or circular.                                                                 |
| `simple?`           | `boolean`           | `false`                     | Simple mode: only prev, page summary and next.                                                     |
| `disabled?`         | `boolean`           | `false`                     | Whether pagination is disabled.                                                                    |
| `hideOnSinglePage?` | `boolean`           | `false`                     | Whether to hide pagination when there is only one page.                                            |
| `prevText?`         | `string`            | `—`                         | Text shown on the previous button instead of the default icon.                                     |
| `nextText?`         | `string`            | `—`                         | Text shown on the next button instead of the default icon.                                         |
| `label?`            | `string`            | `—`                         | Accessible name for the navigation landmark.                                                       |
| `prevLabel?`        | `string`            | `内置“上一页”（随 locale）` | Accessible name for the previous button.                                                           |
| `nextLabel?`        | `string`            | `内置“下一页”（随 locale）` | Accessible name for the next button.                                                               |

### Events

| Event               | Payload              | Description                         |
| ------------------- | -------------------- | ----------------------------------- |
| `update:modelValue` | `[page: number]`     | Emitted when the page changes.      |
| `change`            | `[page: number]`     | Emitted when the page changes.      |
| `currentChange`     | `[page: number]`     | Page change (Element-style alias).  |
| `update:pageSize`   | `[pageSize: number]` | Emitted when the page size changes. |
| `sizeChange`        | `[pageSize: number]` | Emitted when the page size changes. |

### Slots

| Slot      | Payload | Description                                        |
| --------- | ------- | -------------------------------------------------- |
| `prev`    | —       | Previous button content.                           |
| `next`    | —       | Next button content.                               |
| `default` | —       | Custom content, shown when layout contains `slot`. |

### Type definitions

#### `PaginationSize`

Pagination size.

```ts
'sm' | 'md';
```

#### `PaginationVariant`

Pagination visual variant.

```ts
'plain' | 'text' | 'background' | 'outline';
```

#### `PaginationShape`

Pagination button shape.

```ts
'rounded' | 'circle';
```
