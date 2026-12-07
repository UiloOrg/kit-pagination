<script lang="ts">
/** 分页视觉风格。
 * @en Pagination visual variant. */
export type PaginationVariant = 'plain' | 'text' | 'background' | 'outline';

/** 分页按钮形状。
 * @en Pagination button shape. */
export type PaginationShape = 'rounded' | 'circle';

/** 分页尺寸。
 * @en Pagination size. */
export type PaginationSize = 'sm' | 'md';

/** 分页属性。
 * @en Pagination props. */
export interface Props {
  /** 数据总数；与 `pageCount` 二选一。
   * @default 0
   * @en Total number of items; use either this or `pageCount`. */
  total?: number;
  /** 总页数，优先级高于 `total`。
   * @en Total page count, takes precedence over `total`. */
  pageCount?: number;
  /**
   * 每页条数。
   * @default 10
   * @en Items per page.
   */
  pageSize?: number;
  /** 当前页码，从 1 开始。
   * @en Current page, starting at 1. */
  modelValue?: number;
  /**
   * 最大页码按钮数，超过后折叠省略号。
   * @default 7
   * @en Maximum number of page buttons before collapsing with ellipsis.
   */
  pagerCount?: number;
  /**
   * 当前页两侧显示的页码数量；传入时覆盖 `pagerCount`。
   * @en Page buttons shown on each side of the current page; overrides `pagerCount`.
   */
  siblingCount?: number;
  /**
   * 组件布局，逗号分隔：total、sizes、prev、pager、next、jumper、slot，`->` 之后靠右对齐。
   * @default 'prev, pager, next'
   * @en Comma separated layout: total, sizes, prev, pager, next, jumper, slot; items after `->` align right.
   */
  layout?: string;
  /**
   * 可选的每页条数。
   * @default [10, 20, 50]
   * @en Selectable page sizes.
   */
  pageSizes?: number[];
  /**
   * 尺寸档位；未传入时跟随全局配置，未配置回退 md。
   * @default 'md'
   * @en Size; falls back to the global config, then md.
   */
  size?: PaginationSize;
  /**
   * 视觉风格：朴素、纯数字、实底背景或描边。
   * @default 'plain'
   * @en Visual variant: plain, text-only, filled background or outlined.
   */
  variant?: PaginationVariant;
  /**
   * 按钮形状：圆角或圆形。
   * @default 'rounded'
   * @en Button shape: rounded or circular.
   */
  shape?: PaginationShape;
  /**
   * 简洁模式：仅显示上一页、页码摘要与下一页。
   * @default false
   * @en Simple mode: only prev, page summary and next.
   */
  simple?: boolean;
  /**
   * 是否禁用。
   * @default false
   * @en Whether pagination is disabled.
   */
  disabled?: boolean;
  /**
   * 整体对齐方式。
   * @default 'start'
   * @en Overall alignment.
   */
  align?: 'start' | 'center' | 'end';
  /**
   * 只有一页时是否隐藏分页。
   * @default false
   * @en Whether to hide pagination when there is only one page.
   */
  hideOnSinglePage?: boolean;
  /** 上一页按钮显示的文字，替代默认图标。
   * @en Text shown on the previous button instead of the default icon. */
  prevText?: string;
  /** 下一页按钮显示的文字，替代默认图标。
   * @en Text shown on the next button instead of the default icon. */
  nextText?: string;
  /** 导航区域的无障碍名称。
   * @en Accessible name for the navigation landmark. */
  label?: string;
  /** 上一页按钮的无障碍名称。
   * @default 内置“上一页”（随 locale）
   * @defaultEn Built-in "Previous" (locale-aware)
   * @en Accessible name for the previous button; defaults to the current locale label. */
  prevLabel?: string;
  /** 下一页按钮的无障碍名称。
   * @default 内置“下一页”（随 locale）
   * @defaultEn Built-in "Next" (locale-aware)
   * @en Accessible name for the next button; defaults to the current locale label. */
  nextLabel?: string;
}

/** 分页事件。
 * @en Pagination events. */
export interface Emits {
  /** 页码变化。
   * @en Emitted when the page changes. */
  'update:modelValue': [page: number];
  /** 页码变化。
   * @en Emitted when the page changes. */
  change: [page: number];
  /** 页码变化（Element 风格别名）。
   * @en Page change (Element-style alias). */
  currentChange: [page: number];
  /** 每页条数变化。
   * @en Emitted when the page size changes. */
  'update:pageSize': [pageSize: number];
  /** 每页条数变化。
   * @en Emitted when the page size changes. */
  sizeChange: [pageSize: number];
}

/** 分页插槽。
 * @en Pagination slots. */
export interface Slots {
  /** 上一页按钮内容。
   * @en Previous button content. */
  prev: () => unknown;
  /** 下一页按钮内容。
   * @en Next button content. */
  next: () => unknown;
  /** 自定义内容，layout 包含 `slot` 时显示。
   * @en Custom content, shown when layout contains `slot`. */
  default: () => unknown;
}
</script>

<script setup lang="ts">
import { useComponentSize, useUiloLocale, useComponentProps } from '@uilo/kit-config';
import { computed, onMounted, ref, watch } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  total: 0,
  pageSize: 10,
  pagerCount: 7,
  layout: 'prev, pager, next',
  pageSizes: () => [10, 20, 50],
  variant: 'plain',
  shape: 'rounded',
  simple: false,
  disabled: false,
  align: 'start',
  hideOnSinglePage: false,
  prevText: '',
  nextText: '',
  label: '',
  prevLabel: '',
  nextLabel: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UPagination', rawProps);
const { locale } = useUiloLocale();
const resolvedSize = useComponentSize(props, ['sm', 'md'], 'UPagination');
defineSlots<Slots>();

const totalPages = computed(() => {
  if (props.pageCount !== undefined) return Math.max(1, props.pageCount);
  return Math.max(1, Math.ceil(props.total / Math.max(1, props.pageSize)));
});
const current = computed(() => Math.min(Math.max(1, props.modelValue ?? 1), totalPages.value));

const START_ELLIPSIS = 'start-ellipsis';
const END_ELLIPSIS = 'end-ellipsis';

type PageToken = number | typeof START_ELLIPSIS | typeof END_ELLIPSIS;

const siblingPages = computed<PageToken[]>(() => {
  const count = totalPages.value;
  if (count <= 7) return Array.from({ length: count }, (_, index) => index + 1);

  const sibling = Math.max(0, props.siblingCount ?? 1);
  const start = Math.max(2, current.value - sibling);
  const end = Math.min(count - 1, current.value + sibling);
  const tokens: PageToken[] = [1];

  if (start > 2) tokens.push(START_ELLIPSIS);
  else for (let page = 2; page < start; page += 1) tokens.push(page);

  for (let page = start; page <= end; page += 1) tokens.push(page);

  if (end < count - 1) tokens.push(END_ELLIPSIS);
  else for (let page = end + 1; page < count; page += 1) tokens.push(page);

  tokens.push(count);
  return tokens;
});

const compactPager = ref(false);
onMounted(() => {
  compactPager.value = window.matchMedia('(pointer: coarse) and (width < 640px)').matches;
});

const collapsedPages = computed<PageToken[]>(() => {
  const count = totalPages.value;
  const requested = compactPager.value ? Math.min(props.pagerCount, 5) : props.pagerCount;
  const pagerCount = Math.max(5, requested % 2 === 0 ? requested + 1 : requested);
  if (count <= pagerCount) return Array.from({ length: count }, (_, index) => index + 1);

  const page = current.value;
  if (page <= pagerCount - 2) {
    const head = Array.from({ length: pagerCount - 2 }, (_, index) => index + 1);
    return [...head, END_ELLIPSIS, count];
  }
  if (page >= count - pagerCount + 3) {
    const start = count - pagerCount + 3;
    const tail = Array.from({ length: pagerCount - 2 }, (_, index) => start + index);
    return [1, START_ELLIPSIS, ...tail];
  }
  const offset = Math.floor(pagerCount / 2) - 1;
  const start = page - offset;
  const middle = Array.from({ length: pagerCount - 2 }, (_, index) => start + index);
  return [1, START_ELLIPSIS, ...middle, END_ELLIPSIS, count];
});

const pages = computed(() =>
  props.siblingCount !== undefined ? siblingPages.value : collapsedPages.value,
);

const layoutItems = computed(() =>
  props.layout
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean),
);

const format = (template: string, values: Record<string, string | number>): string =>
  Object.entries(values).reduce(
    (text, [key, value]) => text.replace(`{${key}}`, String(value)),
    template,
  );

const totalText = computed(() => format(locale.value.pagination.total, { total: props.total }));
const sizeText = (size: number): string => format(locale.value.pagination.itemsPerPage, { size });

const go = (page: number): void => {
  if (props.disabled || page === current.value) return;
  const next = Math.min(Math.max(1, page), totalPages.value);
  emit('update:modelValue', next);
  emit('change', next);
  emit('currentChange', next);
};

const onSizeChange = (event: Event): void => {
  const size = Number((event.target as HTMLSelectElement).value);
  if (!Number.isFinite(size) || size <= 0) return;
  emit('update:pageSize', size);
  emit('sizeChange', size);
};

const jumpValue = ref(String(current.value));
watch(current, (value) => {
  jumpValue.value = String(value);
});

const commitJump = (): void => {
  const parsed = Number.parseInt(jumpValue.value, 10);
  const next = Number.isNaN(parsed)
    ? current.value
    : Math.min(Math.max(1, parsed), totalPages.value);
  jumpValue.value = String(next);
  go(next);
};
</script>

<template>
  <nav
    v-if="!(hideOnSinglePage && totalPages <= 1)"
    class="u-pagination"
    :class="[
      `u-pagination--${variant}`,
      `u-pagination--${shape}`,
      `u-pagination--${resolvedSize}`,
      `u-pagination--align-${align}`,
      { 'is-simple': simple },
    ]"
    v-bind="{
      ...(disabled ? { 'aria-disabled': 'true' } : {}),
      ...(label ? { 'aria-label': label } : {}),
    }"
  >
    <template v-if="simple">
      <button
        type="button"
        class="u-pagination__button u-pagination__arrow"
        :aria-label="prevLabel || locale.pagination.previous"
        :disabled="disabled || current <= 1"
        @click="go(current - 1)"
      >
        <slot name="prev">{{ prevText || '‹' }}</slot>
      </button>
      <span class="u-pagination__summary">{{ current }} / {{ totalPages }}</span>
      <button
        type="button"
        class="u-pagination__button u-pagination__arrow"
        :aria-label="nextLabel || locale.pagination.next"
        :disabled="disabled || current >= totalPages"
        @click="go(current + 1)"
      >
        <slot name="next">{{ nextText || '›' }}</slot>
      </button>
    </template>

    <template v-else>
      <template v-for="(item, position) in layoutItems" :key="`${item}-${position}`">
        <span v-if="item === '->'" class="u-pagination__spacer" aria-hidden="true" />

        <span v-else-if="item === 'total'" class="u-pagination__total">{{ totalText }}</span>

        <select
          v-else-if="item === 'sizes'"
          class="u-pagination__sizes"
          :value="pageSize"
          :disabled="disabled"
          @change="onSizeChange"
        >
          <option v-for="sizeOption in pageSizes" :key="sizeOption" :value="sizeOption">
            {{ sizeText(sizeOption) }}
          </option>
        </select>

        <button
          v-else-if="item === 'prev'"
          type="button"
          class="u-pagination__button u-pagination__arrow"
          :aria-label="prevLabel || locale.pagination.previous"
          :disabled="disabled || current <= 1"
          @click="go(current - 1)"
        >
          <slot name="prev">{{ prevText || '‹' }}</slot>
        </button>

        <template v-else-if="item === 'pager'">
          <template v-for="token in pages" :key="token">
            <span
              v-if="typeof token === 'string'"
              class="u-pagination__ellipsis"
              aria-hidden="true"
            >
              …
            </span>
            <button
              v-else
              type="button"
              class="u-pagination__button"
              :class="{ 'is-active': token === current }"
              :aria-current="token === current ? 'page' : undefined"
              :disabled="disabled"
              @click="go(token)"
            >
              {{ token }}
            </button>
          </template>
        </template>

        <button
          v-else-if="item === 'next'"
          type="button"
          class="u-pagination__button u-pagination__arrow"
          :aria-label="nextLabel || locale.pagination.next"
          :disabled="disabled || current >= totalPages"
          @click="go(current + 1)"
        >
          <slot name="next">{{ nextText || '›' }}</slot>
        </button>

        <span v-else-if="item === 'jumper'" class="u-pagination__jump">
          <span class="u-pagination__jump-text">{{ locale.pagination.jumpTo }}</span>
          <input
            v-model="jumpValue"
            class="u-pagination__jump-input"
            type="number"
            inputmode="numeric"
            :min="1"
            :max="totalPages"
            :disabled="disabled"
            :aria-label="locale.pagination.jumpTo"
            @keydown.enter="commitJump"
            @blur="commitJump"
          />
          <span class="u-pagination__jump-text">{{ locale.pagination.page }}</span>
        </span>

        <span v-else-if="item === 'slot'" class="u-pagination__slot">
          <slot />
        </span>
      </template>
    </template>
  </nav>
</template>

<style scoped>
.u-pagination {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-1);
  font-family: var(--uilo-font-sans);
  font-size: var(--uilo-font-size-13);
}

.u-pagination--align-center {
  justify-content: center;
}

.u-pagination--align-end {
  justify-content: flex-end;
}

.u-pagination__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  height: max(var(--uilo-control-height-md), var(--uilo-control-height-touch-min));
  padding: 0 var(--uilo-space-2);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-secondary);
  font: inherit;
  cursor: pointer;
}

.u-pagination__button:hover:not(:disabled, .is-active) {
  border-color: var(--uilo-color-border-strong);
  color: var(--uilo-color-text-primary);
}

.u-pagination__button:focus-visible {
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-pixel-offset);
}

.u-pagination__button.is-active {
  border-color: var(--uilo-color-action-primary);
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-text-inverse);
}

.u-pagination__button:disabled {
  color: var(--uilo-color-text-muted);
  cursor: not-allowed;
  opacity: 0.5;
}

.u-pagination__arrow {
  font-size: var(--uilo-font-size-16);
  line-height: var(--uilo-line-height-none);
}

.u-pagination__ellipsis {
  padding: 0 var(--uilo-space-1);
  color: var(--uilo-color-text-muted);
}

.u-pagination__spacer {
  flex: 1;
}

.u-pagination__total {
  margin-right: var(--uilo-space-1);
  color: var(--uilo-color-text-secondary);
}

.u-pagination__sizes {
  height: var(--uilo-control-height-md);
  padding: 0 var(--uilo-space-2);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font: inherit;
}

.u-pagination__summary {
  padding: 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-variant-numeric: tabular-nums;
}

.u-pagination__jump {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  margin-left: var(--uilo-space-1);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.u-pagination__jump-input {
  width: calc(var(--uilo-space-6) * 2 + var(--uilo-space-2));
  height: var(--uilo-control-height-md);
  padding: 0 var(--uilo-space-2);
  border: var(--uilo-border-width-hairline) solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font: inherit;
  font-variant-numeric: tabular-nums;
  text-align: center;
}

.u-pagination__jump-input:focus-visible {
  border-color: var(--uilo-color-action-primary);
  outline: var(--uilo-focus-ring-width) solid var(--uilo-color-focus-ring);
  outline-offset: var(--uilo-pixel-offset);
}

.u-pagination--sm {
  font-size: var(--uilo-font-size-12);
}

.u-pagination--sm .u-pagination__button,
.u-pagination--sm .u-pagination__sizes,
.u-pagination--sm .u-pagination__jump-input {
  min-width: var(--uilo-control-height-sm);
  height: var(--uilo-control-height-sm);
}

.u-pagination--text .u-pagination__button {
  border-color: transparent;
  background: transparent;
}

.u-pagination--text .u-pagination__button:hover:where(:not(:disabled, .is-active)) {
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-primary);
}

.u-pagination--text .u-pagination__button.is-active {
  border-color: transparent;
  background: transparent;
  color: var(--uilo-color-action-primary);
  font-weight: var(--uilo-font-weight-semibold);
}

.u-pagination--background .u-pagination__button {
  border-color: transparent;
  background: var(--uilo-color-bg-subtle);
}

.u-pagination--background .u-pagination__button:hover:where(:not(:disabled, .is-active)) {
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-subtle-fg);
}

.u-pagination--background .u-pagination__button.is-active {
  border-color: transparent;
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary-fg);
}

.u-pagination--outline .u-pagination__button {
  background: transparent;
}

.u-pagination--outline .u-pagination__button.is-active {
  background: var(--uilo-color-action-subtle);
  border-color: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-subtle-fg);
}

.u-pagination--circle .u-pagination__button {
  padding: 0;
  border-radius: var(--uilo-radius-full);
}

/* 移动端不再压缩按钮；触控目标由 --uilo-control-height-touch-min 保证 */
</style>
