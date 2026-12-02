import type {
  Props as UPaginationProps,
  Emits as UPaginationEmits,
  Slots as UPaginationSlots,
} from './UPagination.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UPagination?: UiloComponentDefault<UPaginationProps, UPaginationEmits, UPaginationSlots>;
  }
}
