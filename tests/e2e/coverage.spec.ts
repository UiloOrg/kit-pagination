import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('pagination：折叠页码、每页条数与跳转交互', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/?coverage=1');
  const scope = page.locator('#coverage');
  await expect(scope).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#coverage' });

  await expect(scope.locator('#pg-sibling-mid .u-pagination__ellipsis')).toHaveCount(2);
  await expect(scope.locator('#pg-sibling-start .u-pagination__ellipsis')).toHaveCount(1);
  await expect(scope.locator('#pg-sibling-end .u-pagination__ellipsis')).toHaveCount(1);
  await expect(scope.locator('#pg-tail .u-pagination__ellipsis')).toHaveCount(1);
  await expect(scope.locator('#pg-middle .u-pagination__ellipsis')).toHaveCount(2);

  const middle = scope.locator('#pg-middle');
  await middle.getByRole('button', { name: '11', exact: true }).click();
  await expect(middle.getByRole('button', { name: '11', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await middle.getByRole('button', { name: '11', exact: true }).click();
  await expect(middle.getByRole('button', { name: '11', exact: true })).toHaveAttribute(
    'aria-current',
    'page',
  );

  const layout = scope.locator('#pg-layout');
  await expect(layout.locator('.u-pagination__total')).toContainText('400');
  const sizes = layout.locator('.u-pagination__sizes');
  await expect(sizes).toHaveValue('20');
  await sizes.selectOption('50');
  await expect(sizes).toHaveValue('50');
  await expect(layout.locator('.u-pagination__button.is-active')).toHaveText('3');

  const jumper = scope.locator('#pg-jumper');
  const jumpInput = jumper.locator('.u-pagination__jump-input');
  await expect(jumpInput).toHaveValue('5');
  await jumper.getByRole('button', { name: '4', exact: true }).click();
  await expect(jumpInput).toHaveValue('4');
  await jumpInput.fill('7');
  await jumpInput.press('Enter');
  await expect(jumper.locator('.u-pagination__button.is-active')).toHaveText('7');
  await expect(jumpInput).toHaveValue('7');
  await jumpInput.fill('999');
  await jumpInput.press('Enter');
  await expect(jumper.locator('.u-pagination__button.is-active')).toHaveText('20');
  await expect(jumpInput).toHaveValue('20');
  await jumpInput.fill('');
  await jumpInput.press('Enter');
  await expect(jumper.locator('.u-pagination__button.is-active')).toHaveText('20');
  await expect(jumpInput).toHaveValue('20');

  await expect(scope.locator('#pg-disabled .u-pagination__button').first()).toBeDisabled();
  await captureStep(page, testInfo, '02-jumper', { selector: '#pg-jumper' });
  expect(errors).toEqual([]);
});
