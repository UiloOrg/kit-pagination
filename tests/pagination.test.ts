import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
import { describe, expect, it } from 'vitest';

import UPagination from '../src/UPagination.vue';

const pageButtons = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll('.u-pagination__button:not(.u-pagination__arrow)');

describe('UPagination', () => {
  it('渲染页码并在点击时发出事件', async () => {
    const wrapper = mount(UPagination, { props: { total: 95, pageSize: 10, modelValue: 1 } });
    expect(pageButtons(wrapper).map((button) => button.text())).toEqual(['1', '2', '10']);
    expect(wrapper.findAll('.u-pagination__ellipsis')).toHaveLength(1);
    expect(wrapper.find('[aria-current="page"]').text()).toBe('1');
    await pageButtons(wrapper)[1]!.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([2]);
    expect(wrapper.emitted('change')?.[0]).toEqual([2]);
  });

  it('页数较多时省略中间页码', () => {
    const wrapper = mount(UPagination, { props: { total: 500, pageSize: 10, modelValue: 10 } });
    const text = pageButtons(wrapper).map((button) => button.text());
    expect(text).toEqual(['1', '9', '10', '11', '50']);
    expect(wrapper.findAll('.u-pagination__ellipsis')).toHaveLength(2);
  });

  it('首尾页禁用对应方向按钮', () => {
    const first = mount(UPagination, { props: { total: 30, pageSize: 10, modelValue: 1 } });
    expect(first.find('[aria-label="上一页"]').attributes('disabled')).toBeDefined();
    const last = mount(UPagination, { props: { total: 30, pageSize: 10, modelValue: 3 } });
    expect(last.find('[aria-label="下一页"]').attributes('disabled')).toBeDefined();
  });

  it('内置无障碍文案随语言切换，显式 props 优先', () => {
    const en = mount(UiloConfigProvider, {
      props: { config: { locale: enUS, localeName: 'en-US' } },
      slots: {
        default: () => h(UPagination, { total: 30, pageSize: 10, modelValue: 2 }),
      },
    });
    expect(en.find('[aria-label="Previous page"]').exists()).toBe(true);
    expect(en.find('[aria-label="Next page"]').exists()).toBe(true);

    const custom = mount(UPagination, {
      props: { total: 30, pageSize: 10, modelValue: 2, prevLabel: '前一页' },
    });
    expect(custom.find('[aria-label="前一页"]').exists()).toBe(true);
  });

  it('支持朴素、实底、描边风格与圆形按钮', () => {
    const plain = mount(UPagination, { props: { total: 50 } });
    expect(plain.classes()).toContain('u-pagination--plain');
    expect(plain.classes()).toContain('u-pagination--rounded');

    const filled = mount(UPagination, { props: { total: 50, variant: 'background' } });
    expect(filled.classes()).toContain('u-pagination--background');

    const outlined = mount(UPagination, {
      props: { total: 50, variant: 'outline', shape: 'circle' },
    });
    expect(outlined.classes()).toContain('u-pagination--outline');
    expect(outlined.classes()).toContain('u-pagination--circle');
  });

  it('简洁模式只渲染页码摘要与前后按钮', async () => {
    const wrapper = mount(UPagination, {
      props: { total: 120, pageSize: 10, modelValue: 3, simple: true },
    });
    expect(wrapper.find('.u-pagination__summary').text()).toBe('3 / 12');
    expect(pageButtons(wrapper)).toHaveLength(0);
    expect(wrapper.findAll('.u-pagination__arrow')).toHaveLength(2);
    await wrapper.find('[aria-label="下一页"]').trigger('click');
    expect(wrapper.emitted('change')?.[0]).toEqual([4]);
  });
});
