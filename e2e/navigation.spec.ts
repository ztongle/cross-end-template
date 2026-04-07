import { test, expect } from '@playwright/test';

test.describe('导航测试', () => {
  test('应该可以导航到列表页', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('link', { name: '列表' }).click();
    
    await expect(page).toHaveURL('/list');
    await expect(page.locator('h1')).toContainText('列表页');
  });

  test('应该可以导航到关于页', async ({ page }) => {
    await page.goto('/');
    
    await page.getByRole('link', { name: '关于' }).click();
    
    await expect(page).toHaveURL('/about');
    await expect(page.locator('h1')).toContainText('关于我们');
  });

  test('应该可以导航回首页', async ({ page }) => {
    await page.goto('/list');
    
    await page.getByRole('link', { name: '首页' }).click();
    
    await expect(page).toHaveURL('/');
    await expect(page.locator('h1')).toContainText('欢迎使用跨端模板');
  });
});

test.describe('列表页测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/list');
  });

  test('应该显示列表项', async ({ page }) => {
    await expect(page.getByText('列表项 1')).toBeVisible();
    await expect(page.getByText('列表项 2')).toBeVisible();
    await expect(page.getByText('列表项 3')).toBeVisible();
  });

  test('应该显示分类标签', async ({ page }) => {
    await expect(page.getByText('技术')).toBeVisible();
    await expect(page.getByText('产品')).toBeVisible();
    await expect(page.getByText('设计')).toBeVisible();
  });

  test('应该显示当前设备信息', async ({ page }) => {
    await expect(page.getByText(/当前设备:/)).toBeVisible();
  });
});

test.describe('关于页测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/about');
  });

  test('应该显示项目目标', async ({ page }) => {
    await expect(page.getByText('项目目标')).toBeVisible();
    await expect(page.getByText(/提供一套可直接落地/)).toBeVisible();
  });

  test('应该显示技术栈信息', async ({ page }) => {
    await expect(page.getByText('技术栈')).toBeVisible();
    await expect(page.getByText('React 18')).toBeVisible();
    await expect(page.getByText('TypeScript')).toBeVisible();
  });

  test('应该显示测试覆盖信息', async ({ page }) => {
    await expect(page.getByText('测试覆盖')).toBeVisible();
    await expect(page.getByText('Vitest')).toBeVisible();
    await expect(page.getByText('Playwright')).toBeVisible();
  });
});
