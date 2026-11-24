<script setup lang="ts">
import { useUiloLocale } from '@uilo/kit-config';
import { computed } from 'vue';

import type { Emits, Props, Slots } from './pagination.types';

const props = withDefaults(defineProps<Props>(), {
  pageSize: 10,
  siblingCount: 1,
  disabled: false,
  label: '',
  prevLabel: '',
  nextLabel: '',
  variant: 'plain',
  shape: 'rounded',
  simple: false,
});
const emit = defineEmits<Emits>();
const { locale } = useUiloLocale();
defineSlots<Slots>();

const totalPages = computed(() =>
  Math.max(1, Math.ceil(props.total / Math.max(1, props.pageSize))),
);
const current = computed(() => Math.min(Math.max(1, props.modelValue ?? 1), totalPages.value));

type PageToken = number | 'start-ellipsis' | 'end-ellipsis';

const pages = computed<PageToken[]>(() => {
  const count = totalPages.value;
  if (count <= 7) return Array.from({ length: count }, (_, index) => index + 1);

  const sibling = Math.max(0, props.siblingCount);
  const start = Math.max(2, current.value - sibling);
  const end = Math.min(count - 1, current.value + sibling);
  const tokens: PageToken[] = [1];

  if (start > 2) tokens.push('start-ellipsis');
  else for (let page = 2; page < start; page += 1) tokens.push(page);

  for (let page = start; page <= end; page += 1) tokens.push(page);

  if (end < count - 1) tokens.push('end-ellipsis');
  else for (let page = end + 1; page < count; page += 1) tokens.push(page);

  tokens.push(count);
  return tokens;
});

const go = (page: number): void => {
  if (props.disabled || page === current.value) return;
  const next = Math.min(Math.max(1, page), totalPages.value);
  emit('update:modelValue', next);
  emit('change', next);
};
</script>

<template>
  <nav
    class="u-pagination"
    :class="[`u-pagination--${variant}`, `u-pagination--${shape}`, { 'is-simple': simple }]"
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
        <slot name="prev">‹</slot>
      </button>
      <span class="u-pagination__summary">{{ current }} / {{ totalPages }}</span>
      <button
        type="button"
        class="u-pagination__button u-pagination__arrow"
        :aria-label="nextLabel || locale.pagination.next"
        :disabled="disabled || current >= totalPages"
        @click="go(current + 1)"
      >
        <slot name="next">›</slot>
      </button>
    </template>

    <template v-else>
      <button
        type="button"
        class="u-pagination__button u-pagination__arrow"
        :aria-label="prevLabel || locale.pagination.previous"
        :disabled="disabled || current <= 1"
        @click="go(current - 1)"
      >
        <slot name="prev">‹</slot>
      </button>

      <template v-for="token in pages" :key="token">
        <span v-if="typeof token === 'string'" class="u-pagination__ellipsis" aria-hidden="true">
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

      <button
        type="button"
        class="u-pagination__button u-pagination__arrow"
        :aria-label="nextLabel || locale.pagination.next"
        :disabled="disabled || current >= totalPages"
        @click="go(current + 1)"
      >
        <slot name="next">›</slot>
      </button>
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

.u-pagination__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: var(--uilo-control-height-sm);
  height: var(--uilo-control-height-sm);
  padding: 0 var(--uilo-space-2);
  border: 1px solid var(--uilo-color-border-default);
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
  outline-offset: 1px;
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

.u-pagination--background .u-pagination__button {
  border-color: transparent;
  background: var(--uilo-color-bg-subtle);
}

.u-pagination--background .u-pagination__button:hover:where(:not(:disabled, .is-active)) {
  background: var(--uilo-color-action-subtle);
  color: var(--uilo-color-action-primary);
}

.u-pagination--background .u-pagination__button.is-active {
  border-color: transparent;
  background: var(--uilo-color-action-primary);
  color: var(--uilo-color-text-inverse);
}

.u-pagination--outline .u-pagination__button {
  background: transparent;
}

.u-pagination--outline .u-pagination__button.is-active {
  background: var(--uilo-color-action-subtle);
  border-color: var(--uilo-color-action-primary);
  color: var(--uilo-color-action-primary);
}

.u-pagination--circle .u-pagination__button {
  padding: 0;
  border-radius: var(--uilo-radius-full);
}

.u-pagination__summary {
  padding: 0 var(--uilo-space-2);
  color: var(--uilo-color-text-secondary);
  font-variant-numeric: tabular-nums;
}

@media (width <= 480px) {
  .u-pagination__button {
    min-width: 28px;
    padding: 0 var(--uilo-space-1);
  }
}
</style>
