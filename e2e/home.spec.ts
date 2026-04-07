import { test, expect } from '@playwright/test';

test.describe('首页测试', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('应该显示欢迎横幅', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('欢迎使用跨端模板');
  });

  test('应该显示功能卡片', async ({ page }) => {
    await expect(page.getByText('响应式布局')).toBeVisible();
    await expect(page.getByText('设备感知')).toBeVisible();
    await expect(page.getByText('开箱即用')).toBeVisible();
  });

  test('应该显示导航链接', async ({ page }) => {
    await expect(page.getByRole('link', { name: '首页' })).toBeVisible();
    await expect(page.getByRole('link', { name: '列表' })).toBeVisible();
    await expect(page.getByRole('link', { name: '关于' })).toBeVisible();
  });

  test('应该显示所有变体的按钮', async ({ page }) => {
    await expect(page.getByRole('button', { name: '主要按钮' })).toBeVisible();
    await expect(page.getByRole('button', { name: '次要按钮' })).toBeVisible();
    await expect(page.getByRole('button', { name: '描边按钮' })).toBeVisible();
    await expect(page.getByRole('button', { name: '幽灵按钮' })).toBeVisible();
  });

  test('主要按钮应该可以点击', async ({ page }) => {
    const button = page.getByRole('button', { name: '主要按钮' });
    await expect(button).toBeEnabled();
  });
});

test.describe('响应式布局测试', () => {
  test('PC 端应该显示侧边栏', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');
    
    // PC 端侧边栏应该可见
    await expect(page.getByText('仪表盘')).toBeVisible();
  });

  test('Mobile 端应该隐藏侧边栏并显示汉堡菜单', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Mobile 端应该显示汉堡菜单
    const menuButton = page.getByLabelText('菜单');
    await expect(menuButton).toBeVisible();
    
    // 侧边栏应该隐藏
    await expect(page.getByText('仪表盘')).not.toBeVisible();
  });

  test('Mobile 端点击汉堡菜单应该打开抽屉', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    await page.getByLabelText('菜单').click();
    
    // 抽屉菜单应该打开，显示导航链接
    await expect(page.getByText('首页')).toBeVisible();
    await expect(page.getByText('列表')).toBeVisible();
    await expect(page.getByText('关于')).toBeVisible();
  });
});
