import { describe, it, expect, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Button from './Button';

describe('Button 组件', () => {
  describe('渲染', () => {
    it('应该渲染按钮文本', () => {
      render(<Button>点击我</Button>);
      expect(screen.getByText('点击我')).toBeInTheDocument();
    });

    it('应该应用默认变体样式', () => {
      render(<Button>默认按钮</Button>);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('bg-primary-600');
    });

    it('应该支持不同的变体', () => {
      const { rerender } = render(<Button variant="secondary">次要按钮</Button>);
      expect(screen.getByRole('button')).toHaveClass('bg-gray-600');

      rerender(<Button variant="outline">描边按钮</Button>);
      expect(screen.getByRole('button')).toHaveClass('border-2');

      rerender(<Button variant="ghost">幽灵按钮</Button>);
      expect(screen.getByRole('button')).toHaveClass('text-gray-600');
    });

    it('应该支持不同尺寸', () => {
      const { rerender } = render(<Button size="sm">小按钮</Button>);
      expect(screen.getByRole('button')).toHaveClass('px-3', 'py-1.5', 'text-sm');

      rerender(<Button size="md">中按钮</Button>);
      expect(screen.getByRole('button')).toHaveClass('px-4', 'py-2', 'text-base');

      rerender(<Button size="lg">大按钮</Button>);
      expect(screen.getByRole('button')).toHaveClass('px-6', 'py-3', 'text-lg');
    });
  });

  describe('交互', () => {
    it('应该响应点击事件', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>点击</Button>);
      
      await user.click(screen.getByRole('button'));
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('禁用状态下不应该响应点击', async () => {
      const user = userEvent.setup();
      const handleClick = jest.fn();
      render(<Button disabled onClick={handleClick}>禁用</Button>);
      
      await user.click(screen.getByRole('button'));
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  describe('无障碍', () => {
    it('应该支持自定义 className', () => {
      render(<Button className="custom-class">自定义</Button>);
      expect(screen.getByRole('button')).toHaveClass('custom-class');
    });
  });
});
