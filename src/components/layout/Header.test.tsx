import { describe, it, expect, beforeEach, afterEach, jest } from '@jest/globals';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Header from './Header';

// 包裹组件以提供必要的 Context
const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

// 模拟 innerWidth
const mockInnerWidth = (width: number) => {
  Object.defineProperty(window, 'innerWidth', {
    configurable: true,
    value: width,
  });
};

describe('Header 组件', () => {
  beforeEach(() => {
    jest.spyOn(window, 'addEventListener');
    jest.spyOn(window, 'removeEventListener');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('PC 端渲染', () => {
    it('PC 端应该显示导航链接', () => {
      mockInnerWidth(1024);
      renderWithRouter(<Header />);
      
      expect(screen.getByText('首页')).toBeInTheDocument();
      expect(screen.getByText('列表')).toBeInTheDocument();
      expect(screen.getByText('关于')).toBeInTheDocument();
    });

    it('PC 端不应该显示汉堡菜单按钮', () => {
      mockInnerWidth(1024);
      renderWithRouter(<Header />);
      
      // 在 PC 模式下，汉堡菜单按钮应该存在但被 CSS 隐藏 (md:hidden)
      const menuButton = screen.queryByLabelText('菜单');
      // 检查按钮有 md:hidden 类（通过 CSS 隐藏）
      expect(menuButton).toBeInTheDocument();
      expect(menuButton).toHaveClass('md:hidden');
    });
  });

  describe('Mobile 端渲染', () => {
    it('Mobile 端应该显示汉堡菜单按钮', () => {
      mockInnerWidth(375);
      renderWithRouter(<Header />);
      
      const menuButton = screen.getByLabelText('菜单');
      expect(menuButton).toBeInTheDocument();
    });

    it('Mobile 端点击汉堡菜单应该显示抽屉菜单', () => {
      mockInnerWidth(375);
      renderWithRouter(<Header />);
      
      const menuButton = screen.getByLabelText('菜单');
      fireEvent.click(menuButton);
      
      expect(screen.getByText('首页')).toBeInTheDocument();
      expect(screen.getByText('列表')).toBeInTheDocument();
      expect(screen.getByText('关于')).toBeInTheDocument();
    });
  });

  it('应该调用 onDrawerToggle 回调', () => {
    mockInnerWidth(375);
    const mockCallback = jest.fn();
    renderWithRouter(<Header onDrawerToggle={mockCallback} />);
    
    const menuButton = screen.getByLabelText('菜单');
    fireEvent.click(menuButton);
    
    expect(mockCallback).toHaveBeenCalledWith(true);
  });
});
