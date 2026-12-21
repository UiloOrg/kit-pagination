import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UPagination',
      slug: 'pagination',
      siteId: 'kit',
      sitePath: 'components/pagination',
      category: { 'zh-CN': '导航', 'en-US': 'Navigation' },
      since: '0.1.0',
      examplesOrder: [
        'BasicDemo',
        'PagerCountDemo',
        'VariantDemo',
        'ShapeDemo',
        'SmallDemo',
        'SimpleDemo',
        'JumperDemo',
        'AlignDemo',
        'FeaturesDemo',
        'SinglePageDemo',
      ],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
