/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UPagination',
  category: 'navigation',
  since: '0.1.0',
  i18n: {
    'zh-CN': {
      title: '分页',
      description: '页码导航，支持总数、每页条数、受控页码、省略号与禁用态。',
    },
    'en-US': {
      title: 'Pagination',
      description:
        'Page navigation with total count, page size, controlled page, ellipsis and disabled state.',
    },
  },
} as const;
