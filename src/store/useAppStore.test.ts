import { describe, it, expect, beforeEach } from '@jest/globals';
import { renderHook, act } from '@testing-library/react';
import { useAppStore } from './useAppStore';

describe('useAppStore', () => {
  beforeEach(() => {
    // 重置 store 状态
    useAppStore.setState({
      user: null,
      isAuthenticated: false,
      theme: 'system',
      sidebarOpen: true,
    });
  });

  describe('用户状态', () => {
    it('应该正确设置用户', () => {
      const { result } = renderHook(() => useAppStore());
      
      act(() => {
        result.current.setUser({ id: '1', name: 'Test User', email: 'test@example.com' });
      });
      
      expect(result.current.user).toEqual({
        id: '1',
        name: 'Test User',
        email: 'test@example.com',
      });
      expect(result.current.isAuthenticated).toBe(true);
    });

    it('应该正确清除用户 (logout)', () => {
      const { result } = renderHook(() => useAppStore());
      
      // 先设置用户
      act(() => {
        result.current.setUser({ id: '1', name: 'Test User', email: 'test@example.com' });
      });
      
      // 再登出
      act(() => {
        result.current.logout();
      });
      
      expect(result.current.user).toBe(null);
      expect(result.current.isAuthenticated).toBe(false);
    });
  });

  describe('主题状态', () => {
    it('应该正确设置主题', () => {
      const { result } = renderHook(() => useAppStore());
      
      act(() => {
        result.current.setTheme('dark');
      });
      
      expect(result.current.theme).toBe('dark');
    });

    it('应该支持切换主题', () => {
      const { result } = renderHook(() => useAppStore());
      
      expect(result.current.theme).toBe('system');
      
      act(() => {
        result.current.setTheme('light');
      });
      expect(result.current.theme).toBe('light');
      
      act(() => {
        result.current.setTheme('dark');
      });
      expect(result.current.theme).toBe('dark');
    });
  });

  describe('侧边栏状态', () => {
    it('应该正确切换侧边栏', () => {
      const { result } = renderHook(() => useAppStore());
      
      expect(result.current.sidebarOpen).toBe(true);
      
      act(() => {
        result.current.toggleSidebar();
      });
      expect(result.current.sidebarOpen).toBe(false);
      
      act(() => {
        result.current.toggleSidebar();
      });
      expect(result.current.sidebarOpen).toBe(true);
    });

    it('应该正确设置侧边栏状态', () => {
      const { result } = renderHook(() => useAppStore());
      
      act(() => {
        result.current.setSidebarOpen(false);
      });
      expect(result.current.sidebarOpen).toBe(false);
    });
  });
});
