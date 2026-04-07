import { http, HttpResponse } from 'msw';

export const handlers = [
  // 获取用户列表
  http.get('/api/users', () => {
    return HttpResponse.json([
      { id: '1', name: '张三', email: 'zhangsan@example.com' },
      { id: '2', name: '李四', email: 'lisi@example.com' },
      { id: '3', name: '王五', email: 'wangwu@example.com' },
    ]);
  }),

  // 获取单个用户
  http.get('/api/users/:id', ({ params }) => {
    const { id } = params;
    return HttpResponse.json({
      id,
      name: '张三',
      email: 'zhangsan@example.com',
      role: 'admin',
    });
  }),

  // 创建用户
  http.post('/api/users', async ({ request }) => {
    const body = await request.json() as { name: string; email: string };
    return HttpResponse.json({
      id: '4',
      ...body,
      createdAt: new Date().toISOString(),
    }, { status: 201 });
  }),

  // 更新用户
  http.patch('/api/users/:id', async ({ params, request }) => {
    const { id } = params;
    const body = await request.json() as Record<string, unknown>;
    return HttpResponse.json({
      id,
      ...body,
      updatedAt: new Date().toISOString(),
    });
  }),

  // 删除用户
  http.delete('/api/users/:id', ({ params }) => {
    return HttpResponse.json({ success: true, id: params.id });
  }),

  // 获取列表数据
  http.get('/api/items', ({ request }) => {
    const url = new URL(request.url);
    const page = parseInt(url.searchParams.get('page') || '1');
    const pageSize = parseInt(url.searchParams.get('pageSize') || '10');
    
    const items = Array.from({ length: pageSize }, (_, i) => ({
      id: String((page - 1) * pageSize + i + 1),
      title: `列表项 ${(page - 1) * pageSize + i + 1}`,
      description: `这是第 ${(page - 1) * pageSize + i + 1} 条数据的描述`,
    }));
    
    return HttpResponse.json({
      items,
      total: 50,
      page,
      pageSize,
      totalPages: 5,
    });
  }),
];
