/** 分页视觉风格。
 * @en Pagination visual variant. */
export type PaginationVariant = 'plain' | 'background' | 'outline';

/** 分页按钮形状。
 * @en Pagination button shape. */
export type PaginationShape = 'rounded' | 'circle';

/** 分页属性。
 * @en Pagination props. */
export interface Props {
  /** 数据总数。
   * @en Total number of items. */
  total: number;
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
   * 当前页两侧显示的页码数量。
   * @default 1
   * @en Page buttons shown on each side of the current page.
   */
  siblingCount?: number;
  /** 是否禁用。
   * @default false
   * @en Whether pagination is disabled. */
  disabled?: boolean;
  /**
   * 视觉风格：朴素、实底背景或描边。
   * @default 'plain'
   * @en Visual variant: plain, filled background or outlined.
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
}
