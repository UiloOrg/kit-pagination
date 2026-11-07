import { mount } from '@vue/test-utils';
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
    expect(first.find('[aria-label="Previous page"]').attributes('disabled')).toBeDefined();
    const last = mount(UPagination, { props: { total: 30, pageSize: 10, modelValue: 3 } });
    expect(last.find('[aria-label="Next page"]').attributes('disabled')).toBeDefined();
  });
});
