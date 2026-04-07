import { test, expect } from '@playwright/test';

test.describe('用户列表页测试 (MSW)', () => {
  test('应该显示用户列表', async ({ page }) => {
    await page.goto('/users');
    
    // 等待用户数据加载
    await expect(page.getByText('张三')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText('李四')).toBeVisible();
    await expect(page.getByText('王五')).toBeVisible();
  });

  test('应该显示用户邮箱', async ({ page }) => {
    await page.goto('/users');
    
    await expect(page.getByText('zhangsan@example.com')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText('lisi@example.com')).toBeVisible();
    await expect(page.getByText('wangwu@example.com')).toBeVisible();
  });

  test('应该显示表格结构', async ({ page }) => {
    await page.goto('/users');
    
    // 等待表头出现
    await expect(page.getByText('ID')).toBeVisible({ timeout: 10000 });
    await expect(page.getByText('姓名')).toBeVisible();
    await expect(page.getByText('邮箱')).toBeVisible();
  });

  test('应该显示刷新按钮', async ({ page }) => {
    await page.goto('/users');
    
    await expect(page.getByRole('button', { name: '刷新' })).toBeVisible();
  });

  test('应该可以刷新用户列表', async ({ page }) => {
    await page.goto('/users');
    
    // 等待初始加载完成
    await expect(page.getByText('张三')).toBeVisible({ timeout: 10000 });
    
    // 点击刷新按钮
    await page.getByRole('button', { name: '刷新' }).click();
    
    // 列表应该仍然可见
    await expect(page.getByText('张三')).toBeVisible({ timeout: 10000 });
  });
});

test.describe('用户列表页加载状态', () => {
  test('初始应该显示加载状态', async ({ page }) => {
    await page.goto('/users');
    
    // 加载中状态应该显示
    await expect(page.getByText('加载中...')).toBeVisible();
  });
});
