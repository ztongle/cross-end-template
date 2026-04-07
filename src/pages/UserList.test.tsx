import { describe, it, expect, beforeAll, afterAll, afterEach } from '@jest/globals';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/node';
import UserList from './UserList';

describe('UserList 组件与 MSW 集成测试', () => {
  beforeAll(() => server.listen());
  afterEach(() => server.resetHandlers());
  afterAll(() => server.close());

  describe('初始加载', () => {
    it('应该显示用户列表', async () => {
      render(<UserList />);
      
      await waitFor(() => {
        expect(screen.getByText('张三')).toBeInTheDocument();
        expect(screen.getByText('李四')).toBeInTheDocument();
        expect(screen.getByText('王五')).toBeInTheDocument();
      });
    });

    it('应该显示用户邮箱', async () => {
      render(<UserList />);
      
      await waitFor(() => {
        expect(screen.getByText('zhangsan@example.com')).toBeInTheDocument();
        expect(screen.getByText('lisi@example.com')).toBeInTheDocument();
      });
    });

    it('应该显示加载状态', () => {
      render(<UserList />);
      expect(screen.getByText('加载中...')).toBeInTheDocument();
    });
  });

  describe('用户交互', () => {
    it('应该支持刷新按钮', async () => {
      const user = userEvent.setup();
      render(<UserList />);
      
      // 先等待用户加载完成
      await waitFor(() => {
        expect(screen.getByText('张三')).toBeInTheDocument();
      });
      
      const refreshButton = screen.getByRole('button', { name: '刷新' });
      await user.click(refreshButton);
      
      // 刷新后重新加载，应该还能看到用户列表
      await waitFor(() => {
        expect(screen.getByText('张三')).toBeInTheDocument();
      });
    });
  });

  describe('错误处理', () => {
    it('应该处理 API 错误', async () => {
      // 模拟服务器错误
      server.use(
        http.get('/api/users', () => {
          return HttpResponse.json({ message: '服务器错误' }, { status: 500 });
        })
      );
      
      render(<UserList />);
      
      await waitFor(() => {
        expect(screen.getByText('获取用户失败')).toBeInTheDocument();
      });
    });
  });
});
