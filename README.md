# UPagination 分页

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

页码导航，支持总数、每页条数、受控页码、省略号与禁用态。

- 分类：导航
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-pagination](https://github.com/UiloOrg/kit-pagination)

## 安装

```bash
pnpm add @uilo/kit-pagination
```

## 使用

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
    label="分页"
    prev-label="上一页"
    next-label="下一页"
  />
</template>
```

## 示例

- `BasicDemo.vue`：基础用法

## API

### 属性

| 属性            | 类型      | 默认值                      | 说明                       |
| --------------- | --------- | --------------------------- | -------------------------- |
| `total`         | `number`  | `—`                         | 数据总数。                 |
| `pageSize?`     | `number`  | `10`                        | 每页条数。                 |
| `modelValue?`   | `number`  | `—`                         | 当前页码，从 1 开始。      |
| `siblingCount?` | `number`  | `1`                         | 当前页两侧显示的页码数量。 |
| `disabled?`     | `boolean` | `false`                     | 是否禁用。                 |
| `label?`        | `string`  | `—`                         | 导航区域的无障碍名称。     |
| `prevLabel?`    | `string`  | `内置“上一页”（随 locale）` | 上一页按钮的无障碍名称。   |
| `nextLabel?`    | `string`  | `内置“下一页”（随 locale）` | 下一页按钮的无障碍名称。   |

### 事件

| 事件                | 参数             | 说明       |
| ------------------- | ---------------- | ---------- |
| `update:modelValue` | `[page: number]` | 页码变化。 |
| `change`            | `[page: number]` | 页码变化。 |

### 插槽

| 插槽   | 说明             |
| ------ | ---------------- |
| `prev` | 上一页按钮内容。 |
| `next` | 下一页按钮内容。 |
