// 用户相关类型
export interface User {
  id: string;
  name: string;
  email: string;
  role?: 'admin' | 'user' | 'guest';
  avatar?: string;
  createdAt?: string;
  updatedAt?: string;
}

// 列表项类型
export interface ListItem {
  id: number;
  title: string;
  description: string;
  category: string;
}

// API 响应类型
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// 主题类型
export type Theme = 'light' | 'dark' | 'system';

// 设备类型
export type DeviceType = 'mobile' | 'tablet' | 'pc';

// 按钮变体
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

// 导航链接
export interface NavLink {
  label: string;
  path: string;
  icon?: string;
}
