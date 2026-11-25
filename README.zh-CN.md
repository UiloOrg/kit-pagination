# UPagination 分页

[English](https://github.com/UiloOrg/kit-pagination/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

页码导航，支持总数、每页条数、受控页码、省略号、禁用态，支持 layout 组合（总数、每页条数、跳转、右对齐）、页码数量、尺寸、单页隐藏、朴素/纯数字/实底/描边风格、圆形按钮与简洁模式。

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
- `PagerCountDemo.vue`：页码数量
- `VariantDemo.vue`：视觉风格
- `ShapeDemo.vue`：按钮形状
- `SmallDemo.vue`：小型分页
- `SimpleDemo.vue`：简洁模式
- `JumperDemo.vue`：跳转到指定页
- `AlignDemo.vue`：右对齐跳转
- `FeaturesDemo.vue`：完整布局
- `SinglePageDemo.vue`：单页隐藏

## API

### 属性

| 属性                | 类型                | 默认值                      | 说明                                                                                   |
| ------------------- | ------------------- | --------------------------- | -------------------------------------------------------------------------------------- |
| `total?`            | `number`            | `0`                         | 数据总数；与 `pageCount` 二选一。                                                      |
| `pageCount?`        | `number`            | `—`                         | 总页数，优先级高于 `total`。                                                           |
| `pageSize?`         | `number`            | `10`                        | 每页条数。                                                                             |
| `modelValue?`       | `number`            | `—`                         | 当前页码，从 1 开始。                                                                  |
| `pagerCount?`       | `number`            | `7`                         | 最大页码按钮数，超过后折叠省略号。                                                     |
| `siblingCount?`     | `number`            | `—`                         | 当前页两侧显示的页码数量；传入时覆盖 `pagerCount`。                                    |
| `layout?`           | `string`            | `'prev, pager, next'`       | 组件布局，逗号分隔：total、sizes、prev、pager、next、jumper、slot，`->` 之后靠右对齐。 |
| `pageSizes?`        | `number[]`          | `[10, 20, 50]`              | 可选的每页条数。                                                                       |
| `size?`             | `PaginationSize`    | `'md'`                      | 尺寸档位；未传入时跟随全局配置，未配置回退 md。                                        |
| `variant?`          | `PaginationVariant` | `'plain'`                   | 视觉风格：朴素、纯数字、实底背景或描边。                                               |
| `shape?`            | `PaginationShape`   | `'rounded'`                 | 按钮形状：圆角或圆形。                                                                 |
| `simple?`           | `boolean`           | `false`                     | 简洁模式：仅显示上一页、页码摘要与下一页。                                             |
| `disabled?`         | `boolean`           | `false`                     | 是否禁用。                                                                             |
| `hideOnSinglePage?` | `boolean`           | `false`                     | 只有一页时是否隐藏分页。                                                               |
| `prevText?`         | `string`            | `—`                         | 上一页按钮显示的文字，替代默认图标。                                                   |
| `nextText?`         | `string`            | `—`                         | 下一页按钮显示的文字，替代默认图标。                                                   |
| `label?`            | `string`            | `—`                         | 导航区域的无障碍名称。                                                                 |
| `prevLabel?`        | `string`            | `内置“上一页”（随 locale）` | 上一页按钮的无障碍名称。                                                               |
| `nextLabel?`        | `string`            | `内置“下一页”（随 locale）` | 下一页按钮的无障碍名称。                                                               |

### 事件

| 事件                | 参数                 | 说明                           |
| ------------------- | -------------------- | ------------------------------ |
| `update:modelValue` | `[page: number]`     | 页码变化。                     |
| `change`            | `[page: number]`     | 页码变化。                     |
| `currentChange`     | `[page: number]`     | 页码变化（Element 风格别名）。 |
| `update:pageSize`   | `[pageSize: number]` | 每页条数变化。                 |
| `sizeChange`        | `[pageSize: number]` | 每页条数变化。                 |

### 插槽

| 插槽      | 参数 | 说明                                    |
| --------- | ---- | --------------------------------------- |
| `prev`    | —    | 上一页按钮内容。                        |
| `next`    | —    | 下一页按钮内容。                        |
| `default` | —    | 自定义内容，layout 包含 `slot` 时显示。 |

### 类型定义

#### `PaginationSize`

分页尺寸。

```ts
'sm' | 'md';
```

#### `PaginationVariant`

分页视觉风格。

```ts
'plain' | 'text' | 'background' | 'outline';
```

#### `PaginationShape`

分页按钮形状。

```ts
'rounded' | 'circle';
```
