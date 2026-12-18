import { UiloConfigProvider, enUS } from '@uilo/kit-config';
import { mount } from '@vue/test-utils';
import { h } from 'vue';
import { describe, expect, it } from 'vitest';

import { UPagination } from '../src';

const pageButtons = (wrapper: ReturnType<typeof mount>) =>
  wrapper.findAll('.u-pagination__button:not(.u-pagination__arrow)');

describe('UPagination', () => {
  it('渲染页码并在点击时发出事件', async () => {
    const wrapper = mount(UPagination, { props: { total: 95, pageSize: 10, modelValue: 1 } });
    expect(pageButtons(wrapper).map((button) => button.text())).toEqual([
      '1',
      '2',
      '3',
      '4',
      '5',
      '10',
    ]);
    expect(wrapper.findAll('.u-pagination__ellipsis')).toHaveLength(1);
    expect(wrapper.find('[aria-current="page"]').text()).toBe('1');
    await pageButtons(wrapper)[1]!.trigger('click');
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([2]);
    expect(wrapper.emitted('change')?.[0]).toEqual([2]);
  });

  it('页数较多时省略中间页码', () => {
    const wrapper = mount(UPagination, { props: { total: 500, pageSize: 10, modelValue: 10 } });
    const text = pageButtons(wrapper).map((button) => button.text());
    expect(text).toEqual(['1', '8', '9', '10', '11', '12', '50']);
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

  it('支持纯数字、朴素、实底、描边风格与圆形按钮', () => {
    const text = mount(UPagination, { props: { total: 50, variant: 'text' } });
    expect(text.classes()).toContain('u-pagination--text');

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

  it('支持跳转到指定页并收敛越界值', async () => {
    const wrapper = mount(UPagination, {
      props: {
        total: 200,
        pageSize: 10,
        modelValue: 3,
        layout: 'prev, pager, next, jumper',
      },
    });
    const input = wrapper.find('.u-pagination__jump-input');
    expect(input.exists()).toBe(true);
    expect(wrapper.find('.u-pagination__jump-text').text()).toBe('跳至');

    await input.setValue('7');
    await input.trigger('blur');
    expect(wrapper.emitted('change')?.[0]).toEqual([7]);

    await input.setValue('999');
    await input.trigger('blur');
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([20]);
  });

  it('跳页输入支持 Enter 提交，非数字输入恢复当前页', async () => {
    const wrapper = mount(UPagination, {
      props: { total: 200, pageSize: 10, modelValue: 3, layout: 'jumper' },
    });
    const input = wrapper.find('.u-pagination__jump-input');
    await input.setValue('6');
    await input.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('change')?.at(-1)).toEqual([6]);

    await input.setValue('');
    await input.trigger('blur');
    expect(wrapper.emitted('change')).toHaveLength(1);
    expect((input.element as HTMLInputElement).value).toBe('3');
  });

  it('支持 layout 插槽与右对齐占位', async () => {
    const wrapper = mount(UPagination, {
      props: {
        total: 30,
        pageSize: 10,
        modelValue: 2,
        layout: 'slot, ->, prev, next',
      },
      slots: {
        default: () => h('span', { 'data-test': 'pagination-slot' }, '自定义内容'),
      },
    });
    expect(wrapper.find('.u-pagination__slot [data-test="pagination-slot"]').text()).toBe(
      '自定义内容',
    );
    expect(wrapper.find('.u-pagination__spacer').exists()).toBe(true);
    await wrapper.find('[aria-label="下一页"]').trigger('click');
    expect(wrapper.emitted('change')?.at(-1)).toEqual([3]);
  });

  it('忽略未识别的 layout 项', () => {
    const wrapper = mount(UPagination, {
      props: { total: 30, pageSize: 10, modelValue: 2, layout: 'unknown, prev, next' },
    });
    expect(wrapper.findAll('.u-pagination__arrow')).toHaveLength(2);
    expect(wrapper.find('[aria-label="上一页"]').exists()).toBe(true);
  });

  it('显示总数并可切换每页条数', async () => {
    const wrapper = mount(UPagination, {
      props: {
        total: 400,
        pageSize: 20,
        modelValue: 2,
        layout: 'total, sizes, prev, pager, next',
        pageSizes: [10, 20, 50],
      },
    });
    expect(wrapper.find('.u-pagination__total').text()).toBe('共 400 条');
    const select = wrapper.find('.u-pagination__sizes');
    expect(select.findAll('option')).toHaveLength(3);
    await select.setValue('50');
    expect(wrapper.emitted('update:pageSize')?.[0]).toEqual([50]);
    expect(wrapper.emitted('sizeChange')?.[0]).toEqual([50]);
  });

  it('支持整体对齐', () => {
    const center = mount(UPagination, { props: { total: 50, align: 'center' } });
    expect(center.classes()).toContain('u-pagination--align-center');
    const end = mount(UPagination, { props: { total: 50, align: 'end' } });
    expect(end.classes()).toContain('u-pagination--align-end');
  });

  it('单页时可隐藏分页', () => {
    const wrapper = mount(UPagination, {
      props: { total: 8, pageSize: 10, hideOnSinglePage: true },
    });
    expect(wrapper.find('.u-pagination').exists()).toBe(false);
  });

  it('未显式传 size 时跟随全局配置', () => {
    const wrapper = mount(UiloConfigProvider, {
      props: { config: { size: 'sm' } },
      slots: { default: () => h(UPagination, { total: 50 }) },
    });
    expect(wrapper.find('.u-pagination').classes()).toContain('u-pagination--sm');
  });
});
