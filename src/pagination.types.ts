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
   * @en Accessible name for the previous button; defaults to the current locale label. */
  prevLabel?: string;
  /** 下一页按钮的无障碍名称。
   * @default 内置“下一页”（随 locale）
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
